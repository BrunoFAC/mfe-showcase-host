import { z } from "zod";

const BOOLEAN_TRUE = "true";
const BOOLEAN_FALSE = "false";
const SAME_ORIGIN_API_URL = "";

const emptyToUndefined = (value: unknown) => (value === "" ? undefined : value);

const envSchema = z.object({
	PUBLIC_API_MOCKS: z
		.preprocess(emptyToUndefined, z.enum([BOOLEAN_TRUE, BOOLEAN_FALSE]).default(BOOLEAN_TRUE))
		.transform((value) => value === BOOLEAN_TRUE),
	PUBLIC_API_URL: z.preprocess(emptyToUndefined, z.string().default(SAME_ORIGIN_API_URL)),
});

export type EnvConfigs = z.output<typeof envSchema>;

/** Validation of the build-time PUBLIC_* variables (§26); an invalid result renders the critical error. */
export const envValidation = envSchema.safeParse({
	PUBLIC_API_MOCKS: import.meta.env.PUBLIC_API_MOCKS,
	PUBLIC_API_URL: import.meta.env.PUBLIC_API_URL,
});

export const envConfigs: EnvConfigs = envValidation.success
	? envValidation.data
	: envSchema.parse({});

const API_HEADERS: Record<string, string> = {};

/** Base URL and static headers of the RPC API. */
export const ApiConfig = { headers: API_HEADERS, url: envConfigs.PUBLIC_API_URL };
