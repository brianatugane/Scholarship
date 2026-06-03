<template>
  <div class="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">

    <div class="w-full max-w-5xl grid md:grid-cols-2 gap-6">

      <!-- LEFT: FORM -->
      <div class="bg-slate-900/80 backdrop-blur-xl border border-blue-900 rounded-3xl p-10 shadow-2xl">

        <h1 class="text-4xl font-bold text-white">Create Account</h1>
        <p class="text-blue-300 mt-2 text-sm">
          Join and start applying for scholarships worldwide 🌍
        </p>

        <form @submit.prevent="handleRegister" class="mt-8 space-y-5">

          <!-- Name -->
          <div>
            <label class="text-sm text-blue-200">Full Name</label>
            <input
              v-model="name"
              type="text"
              placeholder="John Doe"
              class="w-full mt-2 px-4 py-3 rounded-xl bg-slate-800 border border-blue-800 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="text-sm text-blue-200">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full mt-2 px-4 py-3 rounded-xl bg-slate-800 border border-blue-800 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <!-- Password -->
          <div>
            <label class="text-sm text-blue-200">Password</label>
            <div class="relative mt-2">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                class="w-full px-4 py-3 rounded-xl bg-slate-800 border border-blue-800 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-3 text-blue-300 text-sm"
              >
                {{ showPassword ? "Hide" : "Show" }}
              </button>
            </div>
          </div>

          <!-- Confirm Password -->
          <div>
            <label class="text-sm text-blue-200">Confirm Password</label>
            <input
              v-model="confirmPassword"
              type="password"
              placeholder="••••••••"
              class="w-full mt-2 px-4 py-3 rounded-xl bg-slate-800 border border-blue-800 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <!-- ERROR -->
          <p v-if="error" class="text-red-400 text-sm">
            {{ error }}
          </p>

          <!-- SUCCESS -->
          <p v-if="success" class="text-green-400 text-sm">
            {{ success }}
          </p>

          <!-- BUTTON -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-600 text-white font-semibold transition flex items-center justify-center gap-2"
          >
            <span v-if="loading" class="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
            <span v-else>Register</span>
          </button>

        </form>
      </div>

      <!-- RIGHT: INFO PANEL -->
      <div class="bg-gradient-to-br from-blue-900 to-slate-950 border border-blue-900 rounded-3xl p-10 text-white shadow-2xl flex flex-col justify-between">

        <div>
          <h2 class="text-3xl font-bold">Why join us?</h2>
          <p class="text-blue-200 mt-2 text-sm">
            Get access to top African & global scholarships instantly.
          </p>

          <ul class="mt-8 space-y-4 text-sm">
            <li class="flex items-center gap-3">
              <span class="bg-blue-700 px-2 py-1 rounded-full">✓</span>
              African & International universities
            </li>
            <li class="flex items-center gap-3">
              <span class="bg-blue-700 px-2 py-1 rounded-full">✓</span>
              Free scholarship alerts
            </li>
            <li class="flex items-center gap-3">
              <span class="bg-blue-700 px-2 py-1 rounded-full">✓</span>
              Personal dashboard tracking
            </li>
            <li class="flex items-center gap-3">
              <span class="bg-blue-700 px-2 py-1 rounded-full">✓</span>
              Easy application system
            </li>
          </ul>
        </div>

        <button
          @click="goLogin"
          class="mt-10 w-full py-3 rounded-xl bg-white text-blue-900 font-semibold hover:bg-gray-100 transition"
        >
          Already have an account? Login
        </button>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const error = ref('')
const success = ref('')
const loading = ref(false)
const showPassword = ref(false)

const handleRegister = async () => {
  error.value = ''
  success.value = ''

  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = 'Please fill in all fields.'
    return
  }

  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters.'
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match.'
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false
    success.value = 'Account created successfully! Redirecting...'

    localStorage.setItem('authenticated', 'true')

    setTimeout(() => {
      router.push('/dashboard')
    }, 1200)

  }, 1500)
}

const goLogin = () => {
  router.push('/login')
}
</script>