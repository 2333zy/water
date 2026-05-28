import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000
})

export function getBuildings() {
  return api.get('/buildings')
}

export function getBuilding(id) {
  return api.get(`/buildings/${id}`)
}

export function postBuilding(payload) {
  return api.post('/buildings', payload)
}

export default api
