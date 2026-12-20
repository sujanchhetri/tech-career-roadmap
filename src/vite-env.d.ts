/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** GoatCounter site code, e.g. "techpath" for techpath.goatcounter.com. Leave empty to hide the counter. */
  readonly VITE_GOATCOUNTER_CODE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  goatcounter?: { count?: (vars: { path: string; title?: string }) => void; no_onload?: boolean };
}
