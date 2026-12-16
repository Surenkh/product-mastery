/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  readonly VITE_PADDLE_CLIENT_TOKEN?: string;
  readonly VITE_PADDLE_ENV?: string;
  readonly VITE_PADDLE_PRICE_MONTHLY_LAUNCH?: string;
  readonly VITE_PADDLE_PRICE_MONTHLY_LIST?: string;
  readonly VITE_PADDLE_PRICE_YEARLY_LAUNCH?: string;
  readonly VITE_PADDLE_PRICE_YEARLY_LIST?: string;
  readonly VITE_ENABLE_GOOGLE_AUTH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
