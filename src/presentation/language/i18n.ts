import { createI18n } from "vue-i18n";
import en from "./en.json";
import tr from "./tr.json";
import { LOCAL_STORAGE } from "../../domain/constants/LocalStorageConstants";

const messages = {
  en,
  tr,
};

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem(LOCAL_STORAGE.LANGUAGE) || "en",
  fallbackLocale: "en",
  messages,
  globalInjection: true,
});

export default i18n;
