import endpoints from './endpoints'

async function handleResponse(res) {
  if (!res.ok) {
    const contentType = res.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const json = await res.json()
      const err = new Error(json.message || res.statusText)
      err.status = res.status
      err.data = json
      throw err
    }
    const text = await res.text()
    const err = new Error(text || res.statusText)
    err.status = res.status
    throw err
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.blob()
}

export async function uploadFile(formData) {
  const res = await fetch(endpoints.uploadFile(), { method: 'POST', body: formData })
  return handleResponse(res)
}

export async function downloadFile(fileName) {
  const res = await fetch(endpoints.downloadFile(fileName))
  return handleResponse(res)
}

// Found items
export async function createFoundItem(payload) {
  const res = await fetch(endpoints.createFoundItem(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleResponse(res)
}

export async function listFoundItems() {
  const res = await fetch(endpoints.listFoundItems())
  return handleResponse(res)
}

export async function getFoundItem(id) {
  const res = await fetch(endpoints.getFoundItem(id))
  return handleResponse(res)
}

export async function deleteFoundItem(id) {
  const res = await fetch(endpoints.deleteFoundItem(id), { method: 'DELETE' })
  return handleResponse(res)
}

// Lost items
export async function createLostItem(payload) {
  const res = await fetch(endpoints.createLostItem(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleResponse(res)
}

export async function listLostItems() {
  const res = await fetch(endpoints.listLostItems())
  return handleResponse(res)
}

export async function getLostItem(id) {
  const res = await fetch(endpoints.getLostItem(id))
  return handleResponse(res)
}

export async function deleteLostItem(id) {
  const res = await fetch(endpoints.deleteLostItem(id), { method: 'DELETE' })
  return handleResponse(res)
}

// Experiences
export async function submitExperience(payload) {
  const res = await fetch(endpoints.submitExperience(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleResponse(res)
}

export async function listExperiences() {
  const res = await fetch(endpoints.listExperiences())
  return handleResponse(res)
}

export async function deleteExperience(id) {
  const res = await fetch(endpoints.deleteExperience(id), { method: 'DELETE' })
  return handleResponse(res)
}

// Admin - Mark as returned
export async function markLostItemReturned(id) {
  const res = await fetch(endpoints.markLostItemReturned(id), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' }
  })
  return handleResponse(res)
}

export async function markFoundItemReturned(id) {
  const res = await fetch(endpoints.markFoundItemReturned(id), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' }
  })
  return handleResponse(res)
}

export default {
  uploadFile,
  downloadFile,
  createFoundItem,
  listFoundItems,
  getFoundItem,
  createLostItem,
  listLostItems,
  getLostItem,
  deleteFoundItem,
  deleteLostItem,
  submitExperience,
  listExperiences,
  deleteExperience,
  markLostItemReturned,
  markFoundItemReturned,
}
