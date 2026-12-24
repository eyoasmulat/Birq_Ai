/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BIRQAI_LOGO_URL?: string
  readonly VITE_AIT_LOGO_URL?: string
  readonly VITE_ERP_SCREENSHOT_URL?: string
  readonly VITE_AIT_EMAIL?: string
  readonly VITE_AIT_PHONE?: string
  readonly VITE_AIT_ADDRESS?: string
  readonly VITE_AIT_LINKEDIN_URL?: string
  readonly VITE_AIT_FACEBOOK_URL?: string
  readonly VITE_AIT_TELEGRAM_URL?: string
}
interface ImportMeta { readonly env: ImportMetaEnv }


