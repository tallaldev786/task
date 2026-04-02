import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { graphqlFetcher } from '../../lib/graphql-client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type Character = {
  __typename?: 'Character';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  gender: CharacterGender;
  id: Scalars['String']['output'];
  image: Scalars['String']['output'];
  name: Scalars['String']['output'];
  status: CharacterStatus;
};

export type CharacterFilterInput = {
  gender?: InputMaybe<CharacterGender>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<CharacterStatus>;
};

export enum CharacterGender {
  Female = 'FEMALE',
  Male = 'MALE',
  Unknown = 'UNKNOWN'
}

export enum CharacterStatus {
  Alive = 'ALIVE',
  Dead = 'DEAD',
  Unknown = 'UNKNOWN'
}

export type Query = {
  __typename?: 'Query';
  characters: Array<Character>;
};


export type QueryCharactersArgs = {
  filter?: InputMaybe<CharacterFilterInput>;
};

export type GetCharactersQueryVariables = Exact<{
  filter?: InputMaybe<CharacterFilterInput>;
}>;


export type GetCharactersQuery = { __typename?: 'Query', characters: Array<{ __typename?: 'Character', id: string, name: string, image: string, status: CharacterStatus, gender: CharacterGender, description: string }> };



export const GetCharactersDocument = `
    query GetCharacters($filter: CharacterFilterInput) {
  characters(filter: $filter) {
    id
    name
    image
    status
    gender
    description
  }
}
    `;

export const useGetCharactersQuery = <
      TData = GetCharactersQuery,
      TError = unknown
    >(
      variables?: GetCharactersQueryVariables,
      options?: Omit<UseQueryOptions<GetCharactersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCharactersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCharactersQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetCharacters'] : ['GetCharacters', variables],
    queryFn: graphqlFetcher<GetCharactersQuery, GetCharactersQueryVariables>(GetCharactersDocument, variables),
    ...options
  }
    )};

useGetCharactersQuery.getKey = (variables?: GetCharactersQueryVariables) => variables === undefined ? ['GetCharacters'] : ['GetCharacters', variables];


useGetCharactersQuery.fetcher = (variables?: GetCharactersQueryVariables, options?: RequestInit['headers']) => graphqlFetcher<GetCharactersQuery, GetCharactersQueryVariables>(GetCharactersDocument, variables, options);
