import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ApiPage from '../views/ApiPage.vue'
import FormPage from '../views/FormPage.vue'

const routes = [
    { path: '/', component: Home, name: 'home' },
    { path: '/api', component: ApiPage, name: 'api' },
    { path: '/form', component: FormPage, name: 'form' }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router