import { CharacterCard, type CharacterCardData } from './CharacterCard';

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="aspect-[4/3] w-full animate-pulse bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="flex gap-2">
          <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200" />
          <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export function CharacterGrid({
  characters,
  isLoading,
  isError,
  errorMessage,
}: {
  characters: CharacterCardData[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
}) {
  if (isError) {
    return (
      <div
        className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-8 text-center text-rose-800 sm:py-6"
        role="alert"
      >
        <p className="font-semibold">Something went wrong</p>
        {errorMessage ? (
          <p className="mt-2 text-sm text-rose-700">{errorMessage}</p>
        ) : null}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-slate-600 sm:px-6 sm:py-16">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mb-4 h-14 w-14 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <p className="text-lg font-semibold text-slate-800">No characters found</p>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          Try adjusting filters or search keywords to see more results.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} />
      ))}
    </div>
  );
}
