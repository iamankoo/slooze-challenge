import { OrdersService } from './orders.service';
import type { CurrentUserCtx } from '../utils/rebac.util';
import { OrderItemInput } from './dto/create-order.dto';
export declare class OrdersResolver {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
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
    orders(user: CurrentUserCtx): Promise<({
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
