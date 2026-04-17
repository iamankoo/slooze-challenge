import { Field, ObjectType, ID, Int } from '@nestjs/graphql';
import { Country } from '@prisma/client';

@ObjectType()
export class PaymentMethod {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field()
  cardHolderName: string;

  @Field()
  cardLast4: string;

  @Field()
  brand: string;

  @Field(() => Int)
  expiryMonth: number;

  @Field(() => Int)
  expiryYear: number;
}
