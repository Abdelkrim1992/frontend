import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import '../src/style.css'
import { createPinia } from 'pinia'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

// Setup Vite environment variables
const appKey = import.meta.env.VITE_PUSHER_APP_KEY
const appCluster = import.meta.env.VITE_PUSHER_APP_CLUSTER

// Make Pusher available globally
window.Pusher = Pusher

// Export Echo instance for use in components
export const echo = new Echo({
  broadcaster: 'pusher',
  key: appKey,
  cluster: appCluster,
  forceTLS: true,
})

// Create and mount Vue app
const app = createApp(App)
app.use(router)
app.use(createPinia())
app.mount('#app')
