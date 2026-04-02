import type { CodegenConfig } from '@graphql-codegen/cli';

const schemaUrl =
  process.env.CODEGEN_SCHEMA_URL ?? 'http://localhost:3001/graphql';

const config: CodegenConfig = {
  overwrite: true,
  schema: schemaUrl,
  documents: 'src/graphql/**/*.graphql',
  generates: {
    'src/graphql/generated/index.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-query',
      ],
      config: {
        reactQueryVersion: 5,
        fetcher: {
          isReactHook: false,
          func: '../../lib/graphql-client#graphqlFetcher',
        },
        exposeFetcher: true,
        exposeQueryKeys: true,
      },
    },
  },
};

export default config;
