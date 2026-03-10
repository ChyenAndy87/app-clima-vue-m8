// main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store/auth' // <--- nuevo

createApp(App)
  .use(router)
  .use(store) // <--- nuevo
  .mount('#app')