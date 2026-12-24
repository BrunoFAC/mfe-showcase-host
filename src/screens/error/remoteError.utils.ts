const CHUNK_LOAD_ERROR_NAME = "ChunkLoadError";
const CHUNK_LOAD_MESSAGE_PATTERN = /Loading (CSS )?chunk .* failed/i;
const CHUNK_RELOAD_FLAG = "chunk_reload_attempted";
const FLAG_VALUE = "true";

/** True for a lazy chunk that could not be fetched (typically after a new deploy). */
export const isChunkLoadError = (error: unknown) =>
	error instanceof Error &&
	(error.name === CHUNK_LOAD_ERROR_NAME || CHUNK_LOAD_MESSAGE_PATTERN.test(error.message));

/** Allows one automatic reload per session (sessionStorage flag), so a broken deploy cannot loop. */
export const shouldReloadForChunkError = () => {
	if (sessionStorage.getItem(CHUNK_RELOAD_FLAG) === FLAG_VALUE) return false;
	sessionStorage.setItem(CHUNK_RELOAD_FLAG, FLAG_VALUE);
	return true;
};
