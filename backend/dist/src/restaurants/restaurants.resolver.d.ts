import { RestaurantsService } from './restaurants.service';
import type { CurrentUserCtx } from '../utils/rebac.util';
export declare class RestaurantsResolver {
    private readonly restaurantsService;
    constructor(restaurantsService: RestaurantsService);
    restaurants(user: CurrentUserCtx): Promise<{
        id: string;
        name: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        description: string;
        imageUrl: string;
    }[]>;
    restaurant(id: string, user: CurrentUserCtx): Promise<({
        menuItems: {
            id: string;
            name: string;
            description: string;
            imageUrl: string;
            price: number;
            isAvailable: boolean;
            restaurantId: string;
        }[];
    } & {
        id: string;
        name: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        description: string;
        imageUrl: string;
    }) | null>;
}
