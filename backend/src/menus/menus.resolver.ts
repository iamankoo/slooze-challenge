import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { MenusService } from './menus.service';
import { MenuItem } from '../models/restaurant.model';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';
import { CurrentUser } from '../auth/current-user.decorator';
import type { CurrentUserCtx } from '../utils/rebac.util';

@Resolver(() => MenuItem)
@UseGuards(JwtAuthGuard, RolesGuard)
export class MenusResolver {
  constructor(private readonly menusService: MenusService) {}

  @Mutation(() => MenuItem)
  @Roles(Role.ADMIN, Role.MANAGER)
  async createMenuItem(
    @Args('restaurantId') restaurantId: string,
    @Args('name') name: string,
    @Args('description') description: string,
    @Args('price') price: number,
    @Args('imageUrl') imageUrl: string,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.menusService.createMenuItem(restaurantId, name, description, price, imageUrl, user);
  }
}
