import { createRouter, createWebHistory } from 'vue-router';
import store from '../store/auth'   // <--- nuevo
import Home from '../views/Home.vue';
import Detalle from '../views/Detalle.vue';
import Login from '../views/Login.vue';   // <--- nueva vista
import Perfil from '../views/Perfil.vue'; // <--- nueva vista

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/detalle/:nombre',
        name: 'Detalle',
        component: Detalle,
        props: true
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/perfil',
        name: 'Perfil',
        component: Perfil,
        meta: { requiresAuth: true } // <--- ruta protegida
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// Guard global para rutas protegidas
router.beforeEach((to, from, next) => {
    if (to.meta.requiresAuth && !store.getters.isAuthenticated) {
        next('/login'); // redirige a login si no está autenticado
    } else {
        next(); // sigue normalmente
    }
});

export default router;
