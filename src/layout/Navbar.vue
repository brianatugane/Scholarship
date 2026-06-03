<template>
  <nav class="sticky top-0 z-50 bg-white shadow-lg border-b border-slate-200">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-primary-700 border border-primary-600/20 rounded-xl flex items-center justify-center">
            <span class="text-blue font-black text-lg tracking-tight">S</span>
          </div>
          <RouterLink to="/" class="text-slate-900 font-bold text-xl hidden md:block">
            Scholarship Portal
          </RouterLink>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <RouterLink
            to="/"
            class="text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            :class="{ 'text-primary-700': $route.path === '/' }"
          >
            {{ $t('nav.home') }}
          </RouterLink>
                    <RouterLink
            to="/about"
            class="text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            :class="{ 'text-primary-700': $route.path === '/about' }"
          >
            {{ $t('About') }}
          </RouterLink>
          <RouterLink
            to="/scholarships"
            class="text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            :class="{ 'text-primary-700': $route.path === '/scholarships' }"
          >
            {{ $t('nav.scholarships') }}
          </RouterLink>
          <RouterLink
            v-if="isAuthenticated"
            to="/dashboard"
            class="text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            :class="{ 'text-primary-700': $route.path === '/dashboard' }"
          >
            {{ $t('nav.dashboard') }}
          </RouterLink>
          <RouterLink
            v-if="!isAuthenticated"
            to="/login"
            class="text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            :class="{ 'text-primary-700': $route.path === '/login' }"
          >
            Login
          </RouterLink>
          <button
            v-if="isAuthenticated"
            @click="logout"
            class="text-slate-900 hover:text-primary-700 transition-colors font-semibold"
          >
            Logout
          </button>
        </div>

        <!-- Language Switcher & Mobile Menu -->
        <div class="flex items-center space-x-4">
          <!-- Language Dropdown -->
          <div class="relative group">
            <button class="bg-white text-primary-700 px-3 py-2 rounded-lg font-semibold hover:bg-primary-100 transition-colors flex items-center space-x-2">
              <span>{{ currentLanguage.toUpperCase() }}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </button>
            <div class="absolute right-0 mt-0 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <button
                v-for="lang in languages"
                :key="lang.code"
                @click="changeLanguage(lang.code)"
                :class="[
                  'w-full text-left px-4 py-3 hover:bg-primary-50 transition-colors',
                  currentLanguage === lang.code && 'bg-primary-100 text-primary-700 font-semibold'
                ]"
              >
                {{ lang.name }}
              </button>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden text-slate-900 hover:text-primary-700 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-white border-t border-slate-200">
        <div class="px-4 py-4 space-y-3">
          <RouterLink
            to="/"
            class="block text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            @click="mobileMenuOpen = false"
          >
            {{ $t('nav.home') }}
          </RouterLink>
          <RouterLink
            to="/scholarships"
            class="block text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            @click="mobileMenuOpen = false"
          >
            {{ $t('nav.scholarships') }}
          </RouterLink>
          <RouterLink
            v-if="isAuthenticated"
            to="/dashboard"
            class="block text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            @click="mobileMenuOpen = false"
          >
            {{ $t('nav.dashboard') }}
          </RouterLink>
          <RouterLink
            v-if="!isAuthenticated"
            to="/login"
            class="block text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            @click="mobileMenuOpen = false"
          >
            Login
          </RouterLink>
          <RouterLink
            v-if="!isAuthenticated"
            to="/register"
            class="block text-slate-900 hover:text-primary-700 transition-colors font-semibold"
            @click="mobileMenuOpen = false"
          >
            Register
          </RouterLink>
          <button
            v-if="isAuthenticated"
            @click="handleLogout"
            class="block w-full text-left text-slate-900 hover:text-primary-700 transition-colors font-semibold"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'

const mobileMenuOpen = ref(false)
const { locale } = useI18n()
const router = useRouter()
const route = useRoute()

const isAuthenticated = computed(() => {
  route.path
  return localStorage.getItem('authenticated') === 'true'
})

const logout = () => {
  localStorage.removeItem('authenticated')
  router.push('/')
  mobileMenuOpen.value = false
}

const handleLogout = () => {
  logout()
  mobileMenuOpen.value = false
}

const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'ar', name: 'العربية' }
]

const currentLanguage = computed(() => locale.value)

const changeLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
  mobileMenuOpen.value = false
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
}
</script>
