"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const rebac_util_1 = require("../utils/rebac.util");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const client_1 = require("@prisma/client");
let OrdersService = class OrdersService {
    prisma;
    auditLogs;
    constructor(prisma, auditLogs) {
        this.prisma = prisma;
        this.auditLogs = auditLogs;
    }
    async createOrder(restaurantId, items, user) {
        const restaurant = await this.prisma.restaurant.findFirst({
            where: { id: restaurantId, ...(0, rebac_util_1.getCountryFilter)(user) },
        });
        if (!restaurant) {
            throw new common_1.NotFoundException('Restaurant not found');
        }
        let total = 0;
        const orderItemsData = [];
        for (const item of items) {
            const menuItem = await this.prisma.menuItem.findFirst({
                where: { id: item.menuItemId, restaurantId },
            });
            if (!menuItem || !menuItem.isAvailable) {
                throw new common_1.BadRequestException(`Menu item ${item.menuItemId} not available`);
            }
            const priceAtPurchase = menuItem.price * item.quantity;
            total += priceAtPurchase;
            orderItemsData.push({
                menuItemId: menuItem.id,
                quantity: item.quantity,
                priceAtPurchase,
            });
        }
        const order = await this.prisma.order.create({
            data: {
                userId: user.id,
                restaurantId,
                status: client_1.OrderStatus.CREATED,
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
    async checkoutOrder(orderId, paymentMethodId, user) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.userId !== user.id && user.role !== client_1.Role.ADMIN && user.role !== client_1.Role.MANAGER) {
            throw new common_1.ForbiddenException('Cannot checkout someone else\'s order');
        }
        if (order.status !== client_1.OrderStatus.CREATED) {
            throw new common_1.BadRequestException('Order is not in CREATED state');
        }
        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: { status: client_1.OrderStatus.PAID },
            include: { items: true },
        });
        await this.auditLogs.logAction('CHECKOUT_ORDER', { orderId, paymentMethodId }, user.id);
        return updatedOrder;
    }
    async cancelOrder(orderId, user) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.userId !== user.id && user.role !== client_1.Role.ADMIN && user.role !== client_1.Role.MANAGER) {
            throw new common_1.ForbiddenException('Cannot cancel someone else\'s order');
        }
        if (order.status === client_1.OrderStatus.PAID || order.status === client_1.OrderStatus.CANCELLED) {
            throw new common_1.BadRequestException('Cannot cancel a paid or already cancelled order');
        }
        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: { status: client_1.OrderStatus.CANCELLED },
            include: { items: true },
        });
        await this.auditLogs.logAction('CANCEL_ORDER', { orderId }, user.id);
        return updatedOrder;
    }
    async findAll(user) {
        let whereCondition = {};
        if (user.role === client_1.Role.MEMBER) {
            whereCondition.userId = user.id;
        }
        else {
            whereCondition.restaurant = (0, rebac_util_1.getCountryFilter)(user);
        }
        return this.prisma.order.findMany({
            where: whereCondition,
            orderBy: { createdAt: 'desc' },
            include: { items: true },
        });
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map