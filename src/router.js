import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import About from './pages/About.vue'
import Scholarships from './pages/Scholarship.vue'
import Application from './pages/Application.vue'
import Dashboard from './pages/Dashboard.vue'
import Login from './pages/Login.vue'
import Register from './pages/Register.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/scholarships',
    name: 'Scholarships',
    component: Scholarships
  },
  {
    path: '/apply/:id',
    name: 'Application',
    component: Application
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { auth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authRequired = to.meta.auth
  const isAuthenticated = localStorage.getItem('authenticated') === 'true'

  if (authRequired && !isAuthenticated) {
    return next({ name: 'Login' })
  }

  if ((to.name === 'Login' || to.name === 'Register') && isAuthenticated) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router
