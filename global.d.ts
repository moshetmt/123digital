export {}

declare global {
  interface Window {
    // Injecté par le <Script> GA4 de components/layout/Racine.tsx en stratégie afterInteractive :
    // absent tant que la page n'est pas hydratée, et bloqué par certains adblockers.
    gtag?: (
      command: 'config' | 'event' | 'js',
      target: string,
      params?: Record<string, unknown>,
    ) => void
  }
}
