export default defineNuxtConfig({
  compatibilityDate: "2026-04-26",
  ssr: false,
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt", "@nuxtjs/i18n"],

  i18n: {
    locales: [{ code: "ar", iso: "ar-EG", dir: "rtl", file: "ar.json" }],
    defaultLocale: "ar",
    lazy: true,
    langDir: "locales/",
    strategy: "no_prefix",
  },

  app: {
    head: {
      htmlAttrs: {
        dir: "rtl",
        lang: "ar",
      },
    },
  },
});
