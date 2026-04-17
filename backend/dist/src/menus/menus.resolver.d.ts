import { MenusService } from './menus.service';
import type { CurrentUserCtx } from '../utils/rebac.util';
export declare class MenusResolver {
    private readonly menusService;
    constructor(menusService: MenusService);
    createMenuItem(restaurantId: string, name: string, description: string, price: number, imageUrl: string, user: CurrentUserCtx): Promise<{
        id: string;
        name: string;
        description: string;
        imageUrl: string;
        price: number;
        isAvailable: boolean;
        restaurantId: string;
    }>;
}
