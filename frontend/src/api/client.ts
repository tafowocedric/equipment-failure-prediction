// Small fetch wrapper: every problem becomes a list of short Russian messages
const BASE = '/api'

export class ApiError extends Error {
  messages: string[]

  constructor(detail: string | string[]) {
    const messages = Array.isArray(detail) ? detail : [detail]
    super(messages.join(' '))
    this.messages = messages
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(BASE + path, init)
  } catch {
    throw new ApiError('Сервер недоступен. Запустите backend и обновите страницу.')
  }

  if (response.ok) return response.json() as Promise<T>
  // The proxy answers 5xx without JSON when the backend is stopped
  const body = await response.json().catch(() => null)
  throw new ApiError(body?.detail ?? 'Сервер недоступен. Запустите backend и обновите страницу.')
}

function query(params?: Record<string, string | number | undefined | null>) {
  const entries = Object.entries(params ?? {}).filter(([, v]) => v !== undefined && v !== null && v !== '')
  return entries.length ? '?' + new URLSearchParams(entries.map(([k, v]) => [k, String(v)])).toString() : ''
}

export const api = {
  get: <T>(path: string, params?: Record<string, string | number | undefined | null>) => request<T>(path + query(params)),

  post: <T>(path: string, body: unknown, headers?: Record<string, string>) =>
    request<T>(path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) }),

  upload: <T>(path: string, file: File | null, headers?: Record<string, string>) => {
    const form = new FormData()
    if (file) form.append('file', file)
    return request<T>(path, { method: 'POST', headers, body: form })
  },

  // Link for file downloads (the browser saves the CSV itself)
  url: (path: string, params?: Record<string, string | undefined>) => BASE + path + query(params),
}
