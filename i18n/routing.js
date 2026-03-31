import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: true,
});

export const locales = routing.locales;
export const defaultLocale = routing.defaultLocale;
