import type { AppLanguage } from "shared/i18n";
import type { Role } from "shared/stores";

/** i18n keys of the role names (host namespace). */
export const ROLE_LABEL_KEYS: Record<Role, string> = {
	admin: "roles.admin",
	operator: "roles.operator",
	viewer: "roles.viewer",
};

/** i18n keys of what each role can do (host namespace). */
export const ROLE_DESCRIPTION_KEYS: Record<Role, string> = {
	admin: "roles.admin.description",
	operator: "roles.operator.description",
	viewer: "roles.viewer.description",
};

/** i18n keys of the language names, each written in its own language (host namespace). */
export const LANGUAGE_LABEL_KEYS: Record<AppLanguage, string> = {
	en: "profile.language.en",
	pt: "profile.language.pt",
};
