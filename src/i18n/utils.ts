import { ui, defaultLang, i18nUrl } from "./data";

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  const localizedUI: Record<string, string> = ui[lang];
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    let result = (key in localizedUI ? localizedUI[key] : ui[defaultLang][key]);

    if(result === undefined)
      return key;

    return result;
  };
}

export function getLocalizedUrl(lang: keyof typeof i18nUrl) {
  const localizedUrl: Record<string, string> = i18nUrl[lang];
  return function t(key: keyof (typeof i18nUrl)[typeof defaultLang]) {
    if(localizedUrl === undefined)
      return ('/' + lang + '/' + key);

    return key in localizedUrl ? ('/' + lang + '/' + localizedUrl[key]) : ('/' + lang + '/' + key);
  };
}

export function invert(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    result[value] = key;
  }
  return result;
}
