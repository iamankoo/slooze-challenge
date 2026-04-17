import { Resolver, Mutation, Query, Args, Int } from '@nestjs/graphql';
import { PaymentsService } from './payments.service';
import { PaymentMethod } from '../models/payment-method.model';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Country, Role } from '@prisma/client';
import { CurrentUser } from '../auth/current-user.decorator';
import type { CurrentUserCtx } from '../utils/rebac.util';

@Resolver(() => PaymentMethod)
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN) // Completely restrict Payments to ADMIN
export class PaymentsResolver {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Mutation(() => PaymentMethod)
  async createPaymentMethod(
    @Args('cardHolderName') cardHolderName: string,
    @Args('cardLast4') cardLast4: string,
    @Args('brand') brand: string,
    @Args('expiryMonth', { type: () => Int }) expiryMonth: number,
    @Args('expiryYear', { type: () => Int }) expiryYear: number,
    @Args('userId') userId: string,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.paymentsService.createPaymentMethod(
      cardHolderName, cardLast4, brand, expiryMonth, expiryYear, userId, user
    );
  }

  @Mutation(() => PaymentMethod)
  async updatePaymentMethod(
    @Args('id') id: string,
    @Args('cardHolderName', { nullable: true }) cardHolderName: string,
    @Args('expiryMonth', { type: () => Int, nullable: true }) expiryMonth: number,
    @Args('expiryYear', { type: () => Int, nullable: true }) expiryYear: number,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.paymentsService.updatePaymentMethod(
      id, cardHolderName, expiryMonth, expiryYear, user
    );
  }

  @Mutation(() => PaymentMethod)
  async deletePaymentMethod(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserCtx,
  ) {
    return this.paymentsService.deletePaymentMethod(id, user);
  }

  @Query(() => [PaymentMethod])
  async paymentMethods(@CurrentUser() user: CurrentUserCtx) {
    return this.paymentsService.findAll(user);
  }
}
