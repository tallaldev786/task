import { GraphQLClient, type RequestDocument } from 'graphql-request';

const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'http://localhost:3001/graphql';

export const graphqlClient = new GraphQLClient(endpoint);

/**
 * Returns a no-arg function for use as TanStack Query `queryFn`.
 * (GraphQL Code Generator passes the result of this call directly to `queryFn`.)
 */
export function graphqlFetcher<TData, TVariables extends object | undefined>(
  document: RequestDocument,
  variables?: TVariables,
  requestHeaders?: HeadersInit,
): () => Promise<TData> {
  return () => graphqlClient.request<TData>(document, variables, requestHeaders);
}
