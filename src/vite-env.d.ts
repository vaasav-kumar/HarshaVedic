/// <reference types="vite/client" />

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.mov" {
  const src: string;
  export default src;
}
