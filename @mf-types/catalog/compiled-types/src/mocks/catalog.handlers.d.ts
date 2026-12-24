/**
 * Mock handlers of the catalog operations, backed by the in-memory catalog DB. Each checks the role
 * of the session token (§29): read for every role, create/update for operators, delete for admins.
 * Products are catalogue-wide (no ownership).
 */
export declare const catalogHandlers: import("msw").HttpHandler[];
