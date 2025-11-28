import { API_BASE_URL } from './config'

const base = (path) => `${API_BASE_URL}${path}`

const endpoints = {
  uploadFile: () => base('/files/upload'), // POST
  downloadFile: (fileName) => base(`/files/download/${encodeURIComponent(fileName)}`), // GET

  // Found items
  createFoundItem: () => base('/found-items'), // POST
  listFoundItems: () => base('/found-items'), // GET
  getFoundItem: (id) => base(`/found-items/${encodeURIComponent(id)}`), // GET
  deleteFoundItem: (id) => base(`/found-items/${encodeURIComponent(id)}`), // DELETE

  // Lost items
  createLostItem: () => base('/lost-items'), // POST
  listLostItems: () => base('/lost-items'), // GET
  getLostItem: (id) => base(`/lost-items/${encodeURIComponent(id)}`), // GET
  deleteLostItem: (id) => base(`/lost-items/${encodeURIComponent(id)}`), // DELETE

  // Experience
  submitExperience: () => base('/experience/submit'), // POST
  listExperiences: () => base('/experience/list'), // GET
  deleteExperience: (id) => base(`/experience/${encodeURIComponent(id)}`), // DELETE

  // Admin - Mark as returned
  markLostItemReturned: (id) => base(`/lost-items/${encodeURIComponent(id)}/returned`), // PUT
  markFoundItemReturned: (id) => base(`/found-items/${encodeURIComponent(id)}/returned`), // PUT
}

export default endpoints

