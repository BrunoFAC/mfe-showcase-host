// cspell:words jitless
import { z } from "zod";

// DECISION: Zod 4 probes `new Function("")` to decide whether to JIT-compile object parsers. Under the
// CSP (no 'unsafe-eval') the probe is caught but still reported as a script-src violation. jitless
// skips it; Zod keeps this config on globalThis, so the host setting it first covers every remote (ADR-019).
z.config({ jitless: true });
