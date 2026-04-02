import { Field, InputType } from '@nestjs/graphql';
import { CharacterGender, CharacterStatus } from '@prisma/client';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CharacterFilterInput {
  @Field(() => CharacterStatus, { nullable: true })
  @IsOptional()
  @IsEnum(CharacterStatus)
  status?: CharacterStatus;

  @Field(() => CharacterGender, { nullable: true })
  @IsOptional()
  @IsEnum(CharacterGender)
  gender?: CharacterGender;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  search?: string;
}
