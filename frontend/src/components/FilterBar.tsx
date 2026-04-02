'use client';

import type { CharacterFilterBarProps } from '../hooks/use-character-filters';

type FilterState = CharacterFilterBarProps;

export function FilterBar(props: FilterState) {
  const {
    localSearch,
    setLocalSearch,
    statusSelectValue,
    genderSelectValue,
    statusOnChange,
    genderOnChange,
    clearAll,
    hasActiveFilters,
  } = props;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:p-4">
      <div className="flex flex-col gap-4">
        <label className="w-full min-w-0 flex-1 lg:max-w-none">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Search
          </span>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </span>
            <input
              type="search"
              enterKeyHint="search"
              inputMode="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search name or description…"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 text-base text-slate-900 shadow-inner outline-none ring-slate-300 transition focus:border-indigo-300 focus:bg-white focus:ring-2 focus:ring-indigo-200 sm:min-h-0 sm:py-2.5 sm:text-sm"
              autoComplete="off"
            />
          </div>
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-1 lg:flex-row lg:flex-wrap lg:items-end lg:gap-3">
          <label className="min-w-0 flex-1 lg:min-w-[160px]">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Status
            </span>
            <select
              value={statusSelectValue}
              onChange={(e) => statusOnChange(e.target.value)}
              className="min-h-[44px] w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base font-medium text-slate-900 shadow-sm outline-none ring-slate-300 transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200 sm:min-h-0 sm:text-sm"
            >
              <option value="">All</option>
              <option value="ALIVE">Alive</option>
              <option value="DEAD">Dead</option>
              <option value="UNKNOWN">Unknown</option>
            </select>
          </label>

          <label className="min-w-0 flex-1 lg:min-w-[160px]">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Gender
            </span>
            <select
              value={genderSelectValue}
              onChange={(e) => genderOnChange(e.target.value)}
              className="min-h-[44px] w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base font-medium text-slate-900 shadow-sm outline-none ring-slate-300 transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200 sm:min-h-0 sm:text-sm"
            >
              <option value="">All</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="UNKNOWN">Unknown</option>
            </select>
          </label>

          <div className="flex w-full items-stretch sm:col-span-2 lg:col-auto lg:w-auto lg:items-end">
            <button
              type="button"
              onClick={clearAll}
              disabled={!hasActiveFilters}
              className="inline-flex min-h-[44px] w-full flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition active:bg-slate-100 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 sm:w-auto sm:flex-none lg:min-w-[9rem]"
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
