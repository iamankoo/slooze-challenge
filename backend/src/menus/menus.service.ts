import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CurrentUserCtx, getCountryFilter } from '../utils/rebac.util';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { Role } from '@prisma/client';

@Injectable()
export class MenusService {
  constructor(
    private prisma: PrismaService,
    private auditLogs: AuditLogsService
  ) {}

  async createMenuItem(
    restaurantId: string,
    name: string,
    description: string,
    price: number,
    imageUrl: string,
    user: CurrentUserCtx,
  ) {
    // ReBAC check: Make sure the restaurant belongs to the user's country
    const restaurant = await this.prisma.restaurant.findFirst({
      where: {
        id: restaurantId,
        ...getCountryFilter(user),
      },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found or unauthorized');
    }

    const item = await this.prisma.menuItem.create({
      data: {
        restaurantId,
        name,
        description,
        price,
        imageUrl,
        isAvailable: true,
      },
    });

    await this.auditLogs.logAction('CREATE_MENU_ITEM', { itemId: item.id }, user.id);

    return item;
  }
}
