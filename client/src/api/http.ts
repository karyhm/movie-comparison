import type { ApiError } from "./types";

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(path, {
        ...init,
        headers: {
            "Content-Type": "application/json",
            ...(init?.headers ?? {}),
        },
    });

    const contentType = res.headers.get("content-type") ?? "";
    const body = contentType.includes("application/json") ? await res.json() : await res.text();

    if (!res.ok) {
        const err: ApiError = { status: res.status, body };
        throw err;
    }

    return body as T;
}
