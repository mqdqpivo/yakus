import axios from 'axios'

// Важно: используем 127.0.0.1, чтобы точно попасть на тот же адрес,
// на котором работает Uvicorn (http://127.0.0.1:8000)
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api

