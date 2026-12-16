/// <reference path="../.astro/types.d.ts" />
interface ImportMetaEnv {
  readonly PUBLIC_SERVICE_ID: string;
  readonly PUBLIC_TEMPLATE_ID: string;
  readonly PUBLIC_USER_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
