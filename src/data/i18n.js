import { ref, computed } from "vue";
import en from "./en.json";
import id from "./id.json";
import routesData from "./routes.json";

const STORAGE_KEY = "portfolio-locale";
const MESSAGES = { en, id };

function getInitialLocale() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch (e) {
    // Ignore storage access errors
  }
  return "en";
}

const locale = ref(getInitialLocale());

function syncDocumentLang(lang) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("lang", lang);
  }
}

syncDocumentLang(locale.value);

export function useI18n() {
  const content = computed(() => MESSAGES[locale.value] || MESSAGES.en);

  const setLocale = (next) => {
    if (next !== "en" && next !== "id") return;
    locale.value = next;
    syncDocumentLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Ignore storage access errors
    }
  };

  return {
    locale,
    content,
    routes: routesData,
    setLocale,
  };
}

