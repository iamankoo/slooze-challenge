import { Resolver, Query, Args } from '@nestjs/graphql';
import { RestaurantsService } from './restaurants.service';
import { Restaurant } from '../models/restaurant.model';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { CurrentUserCtx } from '../utils/rebac.util';

@Resolver(() => Restaurant)
@UseGuards(JwtAuthGuard)
export class RestaurantsResolver {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Query(() => [Restaurant])
  async restaurants(@CurrentUser() user: CurrentUserCtx) {
    return this.restaurantsService.findAll(user);
  }

  @Query(() => Restaurant, { nullable: true })
  async restaurant(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.restaurantsService.findById(id, user);
  }
}
