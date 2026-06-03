<template>
  <div class="min-h-screen bg-slate-950 flex items-center justify-center px-4">

    <div class="w-full max-w-5xl grid md:grid-cols-2 gap-8">

      <!-- LEFT FORM -->
      <div class="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-10 text-white">

        <h1 class="text-4xl font-extrabold mb-2">Welcome Back 👋</h1>
        <p class="text-gray-300 mb-8">
          Sign in to access your scholarship dashboard
        </p>

        <form @submit.prevent="handleLogin" class="space-y-5">

          <!-- EMAIL -->
          <div>
            <label class="text-sm text-gray-300">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full mt-2 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- PASSWORD -->
          <div>
            <label class="text-sm text-gray-300">Password</label>

            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="w-full mt-2 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- ERROR -->
          <p v-if="error" class="text-red-400 text-sm">
            {{ error }}
          </p>

          <!-- BUTTON -->
          <button
            type="submit"
            class="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-bold transition"
          >
            Login
          </button>
        </form>

        <p class="text-sm text-gray-400 mt-6 text-center">
          Don’t have an account?
          <span @click="goRegister" class="text-blue-400 cursor-pointer hover:underline">
            Register
          </span>
        </p>
      </div>

      <!-- RIGHT PANEL -->
      <div class="hidden md:flex flex-col justify-center text-white">

        <h2 class="text-5xl font-bold mb-6">
          Scholarship Portal 🎓
        </h2>

        <p class="text-gray-300 text-lg mb-8">
          Manage applications, track progress, and discover global opportunities in one place.
        </p>

        <div class="space-y-4 text-gray-300">
          <p>✔ Fast and secure login</p>
          <p>✔ Track scholarship applications</p>
          <p>✔ Global opportunities database</p>
        </div>

        <div class="mt-10 grid grid-cols-3 gap-4 text-center">

          <div class="bg-white/5 border border-white/10 rounded-xl p-4">
            <p class="text-2xl font-bold">1500+</p>
            <p class="text-sm text-gray-400">Scholarships</p>
          </div>

          <div class="bg-white/5 border border-white/10 rounded-xl p-4">
            <p class="text-2xl font-bold">$50M</p>
            <p class="text-sm text-gray-400">Funding</p>
          </div>

          <div class="bg-white/5 border border-white/10 rounded-xl p-4">
            <p class="text-2xl font-bold">10K+</p>
            <p class="text-sm text-gray-400">Students</p>
          </div>

        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')

const router = useRouter()

const handleLogin = () => {
  error.value = ''

  if (!email.value || !password.value) {
    error.value = 'Please fill in all fields.'
    return
  }

  localStorage.setItem('authenticated', 'true')
  router.push('/dashboard')
}

const goRegister = () => {
  router.push('/register')
}
</script>