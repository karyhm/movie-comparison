export function toNumberOrNull(value?: string | null): number | null {
    if (!value) return null;
    const n = Number(String(value).trim());
    return Number.isFinite(n) ? n : null;
}

export function parseRuntimeMinutes(runtime?: string | null): number | null {
    if (!runtime || runtime === "N/A") return null;
    const m = runtime.match(/\d+/);
    if (!m) return null;
    const n = Number(m[0]);
    return Number.isFinite(n) ? n : null;
}
