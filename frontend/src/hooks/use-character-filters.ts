'use client';

import { useQueryStates } from 'nuqs';
import { parseAsString, parseAsStringLiteral } from 'nuqs';
import { useEffect, useMemo, useState } from 'react';
import type { CharacterFilterInput } from '../graphql/generated';
import { CharacterGender, CharacterStatus } from '../graphql/generated';

const STATUS_OPTIONS = ['ALIVE', 'DEAD', 'UNKNOWN'] as const;
const GENDER_OPTIONS = ['MALE', 'FEMALE', 'UNKNOWN'] as const;

export type StatusOption = (typeof STATUS_OPTIONS)[number];
export type GenderOption = (typeof GENDER_OPTIONS)[number];

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

export function useCharacterFilters(): {
  filter: CharacterFilterInput | undefined;
  localSearch: string;
  setLocalSearch: (value: string) => void;
  statusSelectValue: string;
  genderSelectValue: string;
  statusOnChange: (value: string) => void;
  genderOnChange: (value: string) => void;
  clearAll: () => void;
  hasActiveFilters: boolean;
} {
  const [params, setParams] = useQueryStates(
    {
      search: parseAsString.withDefault(''),
      status: parseAsStringLiteral(STATUS_OPTIONS),
      gender: parseAsStringLiteral(GENDER_OPTIONS),
    },
    { history: 'push' },
  );

  const [localSearch, setLocalSearch] = useState(params.search);
  const debouncedSearch = useDebouncedValue(localSearch, 300);

  useEffect(() => {
    setLocalSearch(params.search);
  }, [params.search]);

  useEffect(() => {
    if (debouncedSearch !== params.search) {
      void setParams({ search: debouncedSearch });
    }
  }, [debouncedSearch, params.search, setParams]);

  const filter = useMemo((): CharacterFilterInput | undefined => {
    const next: CharacterFilterInput = {};
    if (params.status !== null) {
      next.status = params.status as CharacterStatus;
    }
    if (params.gender !== null) {
      next.gender = params.gender as CharacterGender;
    }
    const trimmed = debouncedSearch.trim();
    if (trimmed.length > 0) {
      next.search = trimmed;
    }
    if (
      next.status === undefined &&
      next.gender === undefined &&
      next.search === undefined
    ) {
      return undefined;
    }
    return next;
  }, [params.status, params.gender, debouncedSearch]);

  const clearAll = () => {
    setLocalSearch('');
    void setParams({
      search: '',
      status: null,
      gender: null,
    });
  };

  const statusOnChange = (value: string) => {
    if (value === '') {
      void setParams({ status: null });
      return;
    }
    void setParams({ status: value as StatusOption });
  };

  const genderOnChange = (value: string) => {
    if (value === '') {
      void setParams({ gender: null });
      return;
    }
    void setParams({ gender: value as GenderOption });
  };

  const hasActiveFilters =
    debouncedSearch.trim().length > 0 ||
    params.status !== null ||
    params.gender !== null;

  return {
    filter,
    localSearch,
    setLocalSearch,
    statusSelectValue: params.status ?? '',
    genderSelectValue: params.gender ?? '',
    statusOnChange,
    genderOnChange,
    clearAll,
    hasActiveFilters,
  };
}

export type CharacterFilterBarProps = Pick<
  ReturnType<typeof useCharacterFilters>,
  | 'localSearch'
  | 'setLocalSearch'
  | 'statusSelectValue'
  | 'genderSelectValue'
  | 'statusOnChange'
  | 'genderOnChange'
  | 'clearAll'
  | 'hasActiveFilters'
>;
