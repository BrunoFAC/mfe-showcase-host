import type { RequestHandler } from "msw";
/** Catalog mock API, registered by the host worker once the remote loads (§18.2). */
export declare const catalogMockHandlers: RequestHandler[];
