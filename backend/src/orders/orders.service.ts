import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CurrentUserCtx, getCountryFilter } from '../utils/rebac.util';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { OrderItemInput } from './dto/create-order.dto';
import { OrderStatus, Role } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private auditLogs: AuditLogsService
  ) {}

  async createOrder(restaurantId: string, items: OrderItemInput[], user: CurrentUserCtx) {
    // 1. ReBAC verify restaurant is in same country
    const restaurant = await this.prisma.restaurant.findFirst({
      where: { id: restaurantId, ...getCountryFilter(user) },
    });
    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    // 2. Fetch menu items & calculate total
    let total = 0;
    const orderItemsData = [];
    
    for (const item of items) {
      const menuItem = await this.prisma.menuItem.findFirst({
        where: { id: item.menuItemId, restaurantId },
      });
      if (!menuItem || !menuItem.isAvailable) {
        throw new BadRequestException(`Menu item ${item.menuItemId} not available`);
      }
      const priceAtPurchase = menuItem.price * item.quantity;
      total += priceAtPurchase;
      
      orderItemsData.push({
        menuItemId: menuItem.id,
        quantity: item.quantity,
        priceAtPurchase,
      });
    }

    // 3. Create Order
    const order = await this.prisma.order.create({
      data: {
        userId: user.id,
        restaurantId,
        status: OrderStatus.CREATED,
        total,
        country: user.country,
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: true,
      },
    });

    await this.auditLogs.logAction('CREATE_ORDER', { orderId: order.id, total }, user.id);

    return order;
  }

  async checkoutOrder(orderId: string, paymentMethodId: string, user: CurrentUserCtx) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');
    
    if (order.userId !== user.id && user.role !== Role.ADMIN && user.role !== Role.MANAGER) {
        throw new ForbiddenException('Cannot checkout someone else\'s order');
    }

    if (order.status !== OrderStatus.CREATED) {
        throw new BadRequestException('Order is not in CREATED state');
    }

    const updatedOrder = await this.prisma.order.update({
        where: { id: orderId },
        data: { status: OrderStatus.PAID },
        include: { items: true },
    });

    await this.auditLogs.logAction('CHECKOUT_ORDER', { orderId, paymentMethodId }, user.id);

    return updatedOrder;
  }

  async cancelOrder(orderId: string, user: CurrentUserCtx) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');
    
    if (order.userId !== user.id && user.role !== Role.ADMIN && user.role !== Role.MANAGER) {
        throw new ForbiddenException('Cannot cancel someone else\'s order');
    }

    if (order.status === OrderStatus.PAID || order.status === OrderStatus.CANCELLED) {
        throw new BadRequestException('Cannot cancel a paid or already cancelled order');
    }

    const updatedOrder = await this.prisma.order.update({
        where: { id: orderId },
        data: { status: OrderStatus.CANCELLED },
        include: { items: true },
    });

    await this.auditLogs.logAction('CANCEL_ORDER', { orderId }, user.id);

    return updatedOrder;
  }

  async findAll(user: CurrentUserCtx) {
    // Regular users see only their orders.
    // Managers/Admins see all orders in their country.
    let whereCondition: any = {};
    if (user.role === Role.MEMBER) {
       whereCondition.userId = user.id;
    } else {
       whereCondition.restaurant = getCountryFilter(user);
    }

    return this.prisma.order.findMany({
      where: whereCondition,
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    });
  }
}
