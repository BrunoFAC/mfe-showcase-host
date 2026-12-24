import { i18nEn } from "./i18n.en";
import { i18nPt } from "./i18n.pt";

/** Host dictionaries, also used outside React where hooks are not available. */
export const localI18n = { en: i18nEn, pt: i18nPt } as const;
