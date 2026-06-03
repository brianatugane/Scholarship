<template>
  <div class="min-h-screen flex bg-slate-950 text-white">

    <!-- SIDEBAR -->
    <aside class="w-72 bg-slate-900 border-r border-blue-900 flex flex-col">

      <!-- USER -->
      <div class="p-6 border-b border-blue-900 flex items-center gap-3">
        <div class="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-xl">
          👤
        </div>

        <div class="min-w-0">
          <p class="text-sm text-gray-400">Logged in as</p>
          <p class="font-semibold truncate">{{ userEmail }}</p>
        </div>
      </div>

      <!-- NAV -->
      <nav class="flex-1 p-4 space-y-2">

        <RouterLink to="/dashboard" class="block px-4 py-3 rounded-xl hover:bg-blue-800">
          📊 Dashboard
        </RouterLink>

        <RouterLink to="/scholarships" class="block px-4 py-3 rounded-xl hover:bg-blue-800">
          🎓 Scholarships
        </RouterLink>

        <RouterLink to="/applications" class="block px-4 py-3 rounded-xl bg-blue-800">
          📝 My Applications
        </RouterLink>

      </nav>

      <!-- LOGOUT -->
      <div class="p-4 border-t border-blue-900">
        <button
          @click="logout"
          class="w-full bg-red-600 hover:bg-red-500 py-2 rounded-xl"
        >
          Logout
        </button>
      </div>

    </aside>

    <!-- MAIN -->
    <main class="flex-1 p-8">

      <h1 class="text-4xl font-bold mb-2">My Applications</h1>
      <p class="text-gray-400 mb-6">
        Track all your scholarship applications
      </p>

      <!-- FILTER BUTTONS -->
      <div class="flex gap-3 mb-6 flex-wrap">

        <button
          @click="selectedFilter = 'all'"
          class="px-4 py-2 rounded-xl"
          :class="selectedFilter === 'all' ? 'bg-blue-700' : 'bg-slate-800'"
        >
          All ({{ applications.length }})
        </button>

        <button
          @click="selectedFilter = 'pending'"
          class="px-4 py-2 rounded-xl"
          :class="selectedFilter === 'pending' ? 'bg-yellow-600' : 'bg-slate-800'"
        >
          Pending ({{ count('pending') }})
        </button>

        <button
          @click="selectedFilter = 'accepted'"
          class="px-4 py-2 rounded-xl"
          :class="selectedFilter === 'accepted' ? 'bg-green-600' : 'bg-slate-800'"
        >
          Accepted ({{ count('accepted') }})
        </button>

        <button
          @click="selectedFilter = 'rejected'"
          class="px-4 py-2 rounded-xl"
          :class="selectedFilter === 'rejected' ? 'bg-red-600' : 'bg-slate-800'"
        >
          Declined ({{ count('rejected') }})
        </button>

      </div>

      <!-- TABLE -->
      <div class="bg-slate-900 border border-blue-900 rounded-2xl p-6">

        <div v-if="filteredApplications.length === 0" class="text-center py-10 text-gray-400">
          No applications found
        </div>

        <table v-else class="w-full text-left">

          <thead class="text-blue-300 text-sm border-b border-blue-900">
            <tr>
              <th class="py-3">Scholarship</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Deadline</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="app in filteredApplications"
              :key="app.id"
              class="border-b border-slate-800 hover:bg-slate-800/40"
            >

              <td class="py-4">
                <p class="font-semibold">{{ app.scholarshipName }}</p>
                <p class="text-xs text-gray-400">{{ app.university }}</p>
              </td>

              <td>
                <span
                  class="px-3 py-1 rounded-full text-xs font-bold"
                  :class="statusClass(app.status)"
                >
                  {{ app.status }}
                </span>
              </td>

              <td class="text-blue-400 font-semibold">
                {{ app.amount }}
              </td>

              <td class="text-gray-400 text-sm">
                {{ formatDate(app.deadline) }}
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </main>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const userEmail = ref('')
const applications = ref([])
const selectedFilter = ref('all')

onMounted(() => {
  userEmail.value = localStorage.getItem('email') || 'Guest User'

  applications.value = JSON.parse(localStorage.getItem('applications')) || []
})

/* FILTERED DATA */
const filteredApplications = computed(() => {
  if (selectedFilter.value === 'all') return applications.value
  return applications.value.filter(a => a.status === selectedFilter.value)
})

/* COUNT BADGE */
const count = (status) => {
  return applications.value.filter(a => a.status === status).length
}

/* STATUS STYLE */
const statusClass = (status) => {
  return {
    pending: 'bg-yellow-500/20 text-yellow-300',
    accepted: 'bg-green-500/20 text-green-300',
    rejected: 'bg-red-500/20 text-red-300',
    applied: 'bg-blue-500/20 text-blue-300'
  }[status] || 'bg-gray-500/20'
}

/* DATE */
const formatDate = (date) => new Date(date).toLocaleDateString()

/* LOGOUT */
const logout = () => {
  localStorage.removeItem('email')
  localStorage.removeItem('authenticated')
  router.push('/login')
}
</script>