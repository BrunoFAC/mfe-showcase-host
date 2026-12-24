const SECONDS_PER_MINUTE = 60;
const CACHE_TIME_MINUTES = 30;
const STALE_TIME_MINUTES = 5;

/** Seconds a query stays in memory after its last observer unmounts. */
export const CACHE_TIME_SECONDS = CACHE_TIME_MINUTES * SECONDS_PER_MINUTE;

/** Seconds query data is considered fresh. */
export const STALE_TIME_SECONDS = STALE_TIME_MINUTES * SECONDS_PER_MINUTE;
