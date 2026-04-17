import { PrismaService } from '../prisma.service';
import { CurrentUserCtx } from '../utils/rebac.util';
export declare class RestaurantsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(user: CurrentUserCtx): Promise<{
        id: string;
        name: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        description: string;
        imageUrl: string;
    }[]>;
    findById(id: string, user: CurrentUserCtx): Promise<({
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
