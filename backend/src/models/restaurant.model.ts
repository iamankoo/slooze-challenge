import { Field, ObjectType, ID } from '@nestjs/graphql';
import { Country } from '@prisma/client';

@ObjectType()
export class MenuItem {
  @Field(() => ID)
  id: string;

  @Field()
  restaurantId: string;

  @Field()
  name: string;

  @Field()
  description: string;

  @Field()
  imageUrl: string;

  @Field()
  price: number;

  @Field()
  isAvailable: boolean;
}

@ObjectType()
export class Restaurant {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  description: string;

  @Field()
  imageUrl: string;

  @Field(() => Country)
  country: Country;

  @Field()
  createdAt: Date;

  @Field(() => [MenuItem], { nullable: 'items' })
  menuItems?: MenuItem[];
}
