import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './connexion.css'
import './assets/base.css'

createApp(App).mount('#app')

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')


createApp(App).use(router).mount('#app')
