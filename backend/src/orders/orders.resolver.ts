import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { OrdersService } from './orders.service';
import { Order } from '../models/order.model';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { CurrentUserCtx } from '../utils/rebac.util';
import { OrderItemInput } from './dto/create-order.dto';

@Resolver(() => Order)
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersResolver {
  constructor(private readonly ordersService: OrdersService) {}

  @Mutation(() => Order)
  async createOrder(
    @Args('restaurantId') restaurantId: string,
    @Args('items', { type: () => [OrderItemInput] }) items: OrderItemInput[],
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.ordersService.createOrder(restaurantId, items, user);
  }

  @Mutation(() => Order)
  async checkoutOrder(
    @Args('orderId') orderId: string,
    @Args('paymentMethodId') paymentMethodId: string,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.ordersService.checkoutOrder(orderId, paymentMethodId, user);
  }

  @Mutation(() => Order)
  async cancelOrder(
    @Args('orderId') orderId: string,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.ordersService.cancelOrder(orderId, user);
  }

  @Query(() => [Order])
  async orders(@CurrentUser() user: CurrentUserCtx) {
    return this.ordersService.findAll(user);
  }
}
