import { sharedHandlers } from "shared/mocks";
import { createTestServer } from "./createTestServer";

/** MSW server of the host tests. */
export const hostTestServer = createTestServer(...sharedHandlers);
