export function mockFetchOk(json: unknown, init?: { status?: number }) {
  return Promise.resolve({
    ok: true,
    status: init?.status ?? 200,
    json: async () => json,
  } as any);
}

export function mockFetchFailStatus(status = 500, json: unknown = {}) {
  return Promise.resolve({
    ok: false,
    status,
    json: async () => json,
  } as any);
}

export function mockFetchThrows(message = "Network error") {
  return Promise.reject(new Error(message));
}
