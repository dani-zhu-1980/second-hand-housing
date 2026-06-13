const API_BASE = '/api'

export async function fetchAPI(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options)
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  const data = await res.json()
  const total = res.headers.get('X-Total-Count')
  return { data, total: total ? parseInt(total) : null }
}
