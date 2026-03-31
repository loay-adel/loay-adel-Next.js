import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale) {
    locale = routing.defaultLocale;
  }

  if (!routing.locales.includes(locale)) {
    locale = routing.defaultLocale;
  }

  try {
    const messages = (await import(`../messages/${locale}.json`)).default;

    return {
      locale,
      messages,
    };
  } catch (error) {
    console.error(`Failed to load messages for ${locale}:`, error);
    const fallbackMessages = (await import(`../messages/en.json`)).default;
    return {
      locale: "en",
      messages: fallbackMessages,
    };
  }
});
