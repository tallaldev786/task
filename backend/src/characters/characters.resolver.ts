import { Args, Query, Resolver } from '@nestjs/graphql';
import { CharactersService } from './characters.service';
import { CharacterFilterInput } from './dto/character-filter.input';
import { Character } from './dto/character.type';

@Resolver(() => Character)
export class CharactersResolver {
  constructor(private readonly charactersService: CharactersService) {}

  @Query(() => [Character], { name: 'characters' })
  async characters(
    @Args('filter', { type: () => CharacterFilterInput, nullable: true })
    filter?: CharacterFilterInput,
  ): Promise<Character[]> {
    return this.charactersService.findAll(filter);
  }
}
