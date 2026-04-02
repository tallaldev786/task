import {
  Field,
  GraphQLISODateTime,
  ObjectType,
  registerEnumType,
} from '@nestjs/graphql';
import { CharacterGender, CharacterStatus } from '@prisma/client';

registerEnumType(CharacterStatus, {
  name: 'CharacterStatus',
});

registerEnumType(CharacterGender, {
  name: 'CharacterGender',
});

@ObjectType()
export class Character {
  @Field(() => String)
  id!: string;

  @Field(() => String)
  name!: string;

  @Field(() => String)
  image!: string;

  @Field(() => String)
  description!: string;

  @Field(() => CharacterStatus)
  status!: CharacterStatus;

  @Field(() => CharacterGender)
  gender!: CharacterGender;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;
}
