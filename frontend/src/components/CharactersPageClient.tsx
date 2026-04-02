'use client';

import { CharacterGrid } from '@/components/CharacterGrid';
import { FilterBar } from '@/components/FilterBar';
import { useGetCharactersQuery } from '@/graphql/generated';
import { useCharacterFilters } from '@/hooks/use-character-filters';

export function CharactersPageClient() {
  const filterBar = useCharacterFilters();
  const { filter } = filterBar;

  const variables = filter === undefined ? {} : { filter };

  const { data, isLoading, isError, error } = useGetCharactersQuery(variables);

  const characters = data?.characters ?? [];

  return (
    <div className="safe-px mx-auto flex w-full max-w-7xl flex-col gap-5 px-3 py-6 sm:gap-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-2 sm:space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 sm:text-sm">
          GraphQL + React Query
        </p>
        <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          Character Management
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Explore characters with server-side filters. URL state is synced with{' '}
          <span className="font-medium text-slate-800">nuqs</span>, data loads through{' '}
          <span className="font-medium text-slate-800">React Query</span>.
        </p>
      </header>

      <FilterBar {...filterBar} />

      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-slate-700">
          {isLoading
            ? 'Loading characters…'
            : `Showing ${characters.length} character${characters.length === 1 ? '' : 's'}`}
        </p>
      </div>

      <CharacterGrid
        characters={characters}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error instanceof Error ? error.message : undefined}
      />
    </div>
  );
}
