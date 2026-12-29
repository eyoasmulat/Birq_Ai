/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BIRQAI_LOGO_URL?: string
  readonly VITE_ERP_SCREENSHOT_URL?: string
  readonly VITE_AIT_EMAIL?: string
  readonly VITE_AIT_PHONE?: string
  readonly VITE_AIT_ADDRESS?: string
  readonly VITE_AIT_LINKEDIN_URL?: string
  readonly VITE_AIT_FACEBOOK_URL?: string
  readonly VITE_AIT_TELEGRAM_URL?: string
  readonly VITE_EMAILJS_SERVICE_ID?: string
  readonly VITE_EMAILJS_TEMPLATE_ID?: string
  readonly VITE_EMAILJS_PUBLIC_KEY?: string
}
interface ImportMeta { readonly env: ImportMetaEnv }


