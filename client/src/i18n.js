import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const LANGUAGES = ["en"];

const loadResources = async () => {
  const resources = {};
  for (const lang of LANGUAGES) {
    try {
      const translation = await import(`../messages/${lang}.json`);
      resources[lang] = { translation: translation.default };
    } catch (error) {
      console.warn(`Failed to load ${lang}.json`, error);
    }
  }
  return resources;
};

export const initI18n = async () => {
  const resources = await loadResources();
  await i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: localStorage.getItem('lng') || 'en',
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
    });
};

export default i18n;