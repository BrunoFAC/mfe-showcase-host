import { HOST_NAMESPACE } from "@i18n";
import { useTranslation } from "react-i18next";

/** Translation hook bound to the host namespace. */
export const useTranslationHost = () => useTranslation(HOST_NAMESPACE);
