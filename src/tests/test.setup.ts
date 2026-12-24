import "./test.server";
import { HOST_NAMESPACE, localI18n } from "@i18n";
import { registerNamespace } from "shared/i18n";
import { setupTestEnvironment } from "./setupTestEnvironment";

setupTestEnvironment();
registerNamespace(HOST_NAMESPACE, localI18n);
