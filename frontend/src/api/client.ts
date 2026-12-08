// Small fetch wrapper: every problem becomes a list of short Russian messages
const BASE = '/api'

// The backend answers its messages in this language (Accept-Language header)
let language: 'ru' | 'en' = 'ru'
export const setApiLanguage = (lang: 'ru' | 'en') => { language = lang }
const serverDown = () => (language === 'ru' ? 'Сервер недоступен. Запустите backend и обновите страницу.' : 'Server unavailable. Start the backend and reload the page.')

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
    response = await fetch(BASE + path, { ...init, headers: { 'Accept-Language': language, ...init?.headers } })
  } catch {
    throw new ApiError(serverDown())
  }

  // HTML instead of JSON means /api did not reach the backend (no proxy)
  const isJson = response.headers.get('content-type')?.includes('application/json')
  if (response.ok && isJson) return response.json() as Promise<T>
  const body = isJson ? await response.json().catch(() => null) : null
  throw new ApiError(body?.detail ?? serverDown())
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

  // Link for file downloads (the browser saves the CSV itself); lang picks the CSV headers
  url: (path: string, params?: Record<string, string | undefined>) => BASE + path + query({ ...params, lang: language }),
}
