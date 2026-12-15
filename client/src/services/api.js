const API = import.meta.env.VITE_API_BASE_URL || '/api'

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Unable to complete your request. Please try again.')
  return data
}

export function getCourses() {
  return request('/courses')
}

export function submitLead(type, formData) {
  return request(`/leads/${type}`, { method: 'POST', body: JSON.stringify(formData) })
}
