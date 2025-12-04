import { createRouter, createWebHistory } from 'vue-router';
import Connexion from '../login.vue'
import Inscription from '../Inscription.vue';
import HomePage from '../App.vue'

const routes = [
{ path: '/connexion', component: Connexion },
{ path: '/inscription', component: Inscription },
{ path: '/', redirect: '/connexion' },
{ path: '/', name: 'Home', component: HomePage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
