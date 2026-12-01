// API 呼び出しの共通ラッパー。
// ベース URL は Vite のプロキシ（vite.config.ts）経由で /api → http://localhost:3001 に流す。
export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null
    throw new Error(body?.message ?? `API error: ${res.status}`)
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}
