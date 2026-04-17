import { OrderStatus } from '@prisma/client';
export declare class OrderItem {
    id: string;
    menuItemId: string;
    quantity: number;
    priceAtPurchase: number;
}
export declare class Order {
    id: string;
    userId: string;
    restaurantId: string;
    status: OrderStatus;
    total: number;
    createdAt: Date;
    items?: OrderItem[];
}
