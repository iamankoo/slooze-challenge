import { Country } from '@prisma/client';
export declare class MenuItem {
    id: string;
    restaurantId: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
    isAvailable: boolean;
}
export declare class Restaurant {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    country: Country;
    createdAt: Date;
    menuItems?: MenuItem[];
}
