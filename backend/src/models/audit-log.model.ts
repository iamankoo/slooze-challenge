import { Field, ObjectType, ID } from '@nestjs/graphql';
import { GraphQLJSONObject } from 'graphql-type-json';
import { User } from './user.model';

@ObjectType()
export class AuditLog {
  @Field(() => ID)
  id: string;

  @Field({ nullable: true })
  userId?: string;

  @Field()
  action: string;

  @Field(() => GraphQLJSONObject, { nullable: true })
  metadata?: any;

  @Field()
  createdAt: Date;

  @Field(() => User, { nullable: true })
  user?: User;
}
