import type { RequestHandler } from "msw";
import { joinPaths, ModuleBoundary, type RemoteName } from "shared/navigation";
import type { AppScreen, FederatedMenuBuilder, ScreensRecord } from "shared/types";
import { Logger } from "shared/utils";

export type RemoteModule = {
	handlers: RequestHandler[];
	menu: FederatedMenuBuilder[];
	routes: ScreensRecord;
};

export type RemoteDefinition = { boundary: string; load: () => Promise<RemoteModule> };

export type LoadedRemote = { module?: RemoteModule; name: RemoteName };

type RemoteModuleCandidate = { handlers?: unknown; menu?: unknown; routes?: unknown };

const LOG_AREA = "Route";
const REMOTE_LOAD_TIMEOUT_MS = 10_000;

const isRemoteModule = (candidate: RemoteModuleCandidate): candidate is RemoteModule =>
	Array.isArray(candidate.handlers) &&
	Array.isArray(candidate.menu) &&
	typeof candidate.routes === "object" &&
	candidate.routes !== null;

/** Validates an exposed module at runtime: a contract mismatch fails like an unreachable remote. */
export const toRemoteModule = (candidate: RemoteModuleCandidate): RemoteModule => {
	if (!isRemoteModule(candidate)) throw new Error("Remote module does not match the contract");
	return candidate;
};

const loadCatalogModule = async () => {
	const module = await import("catalog/shared");
	return toRemoteModule({
		handlers: module.catalogMockHandlers,
		menu: module.catalogMenuBuilders,
		routes: module.catalogRoutes,
	});
};

const loadOrdersModule = async () => {
	const module = await import("orders/shared");
	return toRemoteModule({
		handlers: module.ordersMockHandlers,
		menu: module.ordersMenuBuilders,
		routes: module.ordersRoutes,
	});
};

/**
 * Remotes known by the host. Each remote exposes RELATIVE routes only;
 * the host applies the boundary to compose absolute paths.
 */
export const remotes = {
	catalog: { boundary: ModuleBoundary.catalog, load: loadCatalogModule },
	orders: { boundary: ModuleBoundary.orders, load: loadOrdersModule },
} as const satisfies Record<RemoteName, RemoteDefinition>;

/** Order matters for route registration and menu composition. */
export const REMOTE_DEFINITIONS: readonly RemoteName[] = ["catalog", "orders"];

/** Rejects when the promise does not settle in time, so one slow remote never blocks the app. */
export const withTimeout = <T>(promise: Promise<T>, ms = REMOTE_LOAD_TIMEOUT_MS): Promise<T> => {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<never>((_, reject) => {
		timer = setTimeout(() => reject(new Error(`Remote timed out after ${ms}ms`)), ms);
	});
	return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

/** Absolute routes of a remote: its relative segments prefixed with the boundary. */
export const buildRemoteRoutes = (screens: Record<string, AppScreen>, boundary: string) =>
	Object.values(screens).map(({ Component, minRole, path }) => ({
		minRole,
		path: joinPaths(boundary, path),
		Component,
	}));

/** Loads every remote IN PARALLEL with a timeout; a failing remote yields no module. */
export const loadRemoteModules = async (
	registry: Record<RemoteName, RemoteDefinition> = remotes,
	names: readonly RemoteName[] = REMOTE_DEFINITIONS,
): Promise<LoadedRemote[]> => {
	const results = await Promise.allSettled(names.map((name) => withTimeout(registry[name].load())));
	return names.map((name, index) => {
		const result = results[index];
		if (result?.status === "fulfilled") return { module: result.value, name };
		Logger.warn(LOG_AREA, `Remote "${name}" is unavailable`, result?.reason);
		return { name };
	});
};
