import { PrismaService } from '../prisma.service';
import { CurrentUserCtx } from '../utils/rebac.util';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { OrderItemInput } from './dto/create-order.dto';
export declare class OrdersService {
    private prisma;
    private auditLogs;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService);
    createOrder(restaurantId: string, items: OrderItemInput[], user: CurrentUserCtx): Promise<{
        items: {
            id: string;
            menuItemId: string;
            quantity: number;
            priceAtPurchase: number;
            orderId: string;
        }[];
    } & {
        id: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        userId: string;
        total: number;
        status: import(".prisma/client").$Enums.OrderStatus;
    }>;
    checkoutOrder(orderId: string, paymentMethodId: string, user: CurrentUserCtx): Promise<{
        items: {
            id: string;
            menuItemId: string;
            quantity: number;
            priceAtPurchase: number;
            orderId: string;
        }[];
    } & {
        id: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        userId: string;
        total: number;
        status: import(".prisma/client").$Enums.OrderStatus;
    }>;
    cancelOrder(orderId: string, user: CurrentUserCtx): Promise<{
        items: {
            id: string;
            menuItemId: string;
            quantity: number;
            priceAtPurchase: number;
            orderId: string;
        }[];
    } & {
        id: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        userId: string;
        total: number;
        status: import(".prisma/client").$Enums.OrderStatus;
    }>;
    findAll(user: CurrentUserCtx): Promise<({
        items: {
            id: string;
            menuItemId: string;
            quantity: number;
            priceAtPurchase: number;
            orderId: string;
        }[];
    } & {
        id: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        userId: string;
        total: number;
        status: import(".prisma/client").$Enums.OrderStatus;
    })[]>;
}
