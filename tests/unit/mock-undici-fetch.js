import { vi } from "vitest";

// proxyFetch replaces globalThis.fetch at import time. Stub its transport
// directly, preserving the real undici dispatchers for proxy assertions.
export function mockUndiciFetch(fetch) {
  vi.doMock("undici", async (importOriginal) => ({
    ...await importOriginal(),
    fetch,
  }));
}
