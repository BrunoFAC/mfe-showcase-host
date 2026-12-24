import { BASE_PATH } from "@configs";
import type { RequestHandler } from "msw";
import { createMockWorker, sharedHandlers } from "shared/mocks";

/** MSW browser worker: shared handlers now, remote handlers once the remotes load. */
const mockWorker = createMockWorker(sharedHandlers, { basePath: BASE_PATH });

/** Starts the worker (idempotent); resolves once requests are intercepted. */
export const startMockWorker = () => mockWorker.start();

/** Adds the handlers exposed by the loaded remotes. */
export const registerMockHandlers = (handlers: RequestHandler[]) => mockWorker.use(handlers);
