import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import data from "./data";

const LANGUAGES = ["en", "bm", "zh"];

const loadResources = async () => {
  const resources = {};
  for (const lang of LANGUAGES) {
    try {
      const uiTexts = await import(`../messages/${lang}.json`);
      const contentBlocks = data[lang] || {};

      resources[lang] = {
        translation: {
          ...uiTexts.default,
          ...contentBlocks,
        }
      };
    } catch (error) {
      console.warn(`Failed to load ${lang} translation`, error);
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