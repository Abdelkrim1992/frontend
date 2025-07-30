// src/lib/axiosClient.ts
import axios from 'axios'
import { useRouter } from 'vue-router'


const router = useRouter();

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Loaded from .env
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

axiosClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

axiosClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      router.push({ name: 'Login' })
    }
    return Promise.reject(error)
  }
)

export default axiosClient
