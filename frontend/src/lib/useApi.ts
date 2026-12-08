import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError } from '../api/client'

// Loads data on mount and whenever deps change; reload() fetches again
export function useApi<T>(load: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [loading, setLoading] = useState(true)
  const latest = useRef(0)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(load, deps)

  const reload = useCallback(async () => {
    // Only the newest request may update the page (fast filter clicks)
    const id = ++latest.current
    setLoading(true)
    try {
      const result = await run()
      if (id !== latest.current) return
      setData(result)
      setError(null)
    } catch (e) {
      if (id !== latest.current) return
      setError(e instanceof ApiError ? e : new ApiError(String(e)))
    } finally {
      if (id === latest.current) setLoading(false)
    }
  }, [run])

  useEffect(() => {
    reload()
  }, [reload])

  return { data, error, loading, reload }
}
