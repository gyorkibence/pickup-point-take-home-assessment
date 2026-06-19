/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly GRAPHQL_ENDPOINT: string;
  readonly GEOCODING_ENDPOINT: string;
  readonly SESSION_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
