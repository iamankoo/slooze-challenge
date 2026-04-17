import { Field, ObjectType, ID, Int, registerEnumType } from '@nestjs/graphql';
import { OrderStatus } from '@prisma/client';

registerEnumType(OrderStatus, { name: 'OrderStatus' });

@ObjectType()
export class OrderItem {
  @Field(() => ID)
  id: string;

  @Field()
  menuItemId: string;

  @Field(() => Int)
  quantity: number;

  @Field()
  priceAtPurchase: number;
}

@ObjectType()
export class Order {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field()
  restaurantId: string;

  @Field(() => OrderStatus)
  status: OrderStatus;

  @Field()
  total: number;

  @Field()
  createdAt: Date;

  @Field(() => [OrderItem], { nullable: 'items' })
  items?: OrderItem[];
}
