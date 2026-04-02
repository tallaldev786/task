import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CharacterFilterInput } from './dto/character-filter.input';

@Injectable()
export class CharactersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter?: CharacterFilterInput) {
    const where: Prisma.CharacterWhereInput = {};

    if (filter?.status !== undefined) {
      where.status = filter.status;
    }

    if (filter?.gender !== undefined) {
      where.gender = filter.gender;
    }

    const search = filter?.search?.trim();
    if (search && search.length > 0) {
      // SQLite: `contains` maps to LIKE; ASCII LIKE is case-insensitive by default.
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
      ];
    }

    return this.prisma.character.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }
}
