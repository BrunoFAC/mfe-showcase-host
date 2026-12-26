// Vitest has no Module Federation, and CI checks out only this repo and ../shared (ci.yml, deploy.yml).
// "catalog/shared" and "orders/shared" resolve here under Vitest: importing fails like an unreachable
// remote, which loadRemoteModules already turns into "no module" (§10.2).
export {};

throw new Error("Feature remotes are not loaded under Vitest");
