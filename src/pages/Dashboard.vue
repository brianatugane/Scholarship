<template>
<div class="min-h-screen flex bg-slate-950 text-white">

  <!-- SIDEBAR -->
  <aside class="w-72 bg-slate-900 border-r border-blue-900 flex flex-col">

    <!-- USER -->
    <div class="p-6 border-b border-blue-900 flex items-center gap-4">
      <div
        class="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-2xl"
      >
        👤
      </div>

      <div class="min-w-0">
        <p class="text-sm text-gray-400">Logged in as</p>
        <p class="font-semibold truncate">{{ userEmail }}</p>
      </div>
    </div>

    <!-- NAVIGATION -->
    <nav class="flex-1 p-4 space-y-3">

      <RouterLink
        to="/dashboard"
        class="block px-4 py-3 rounded-xl hover:bg-blue-800 transition"
      >
        📊 Dashboard
      </RouterLink>

      <RouterLink
        to="/scholarships"
        class="block px-4 py-3 rounded-xl hover:bg-blue-800 transition"
      >
        🎓 Scholarships
      </RouterLink>

      <RouterLink
        to="/applications"
        class="block px-4 py-3 rounded-xl bg-blue-800"
      >
        📁 My Applications
      </RouterLink>

    </nav>

    <!-- LOGOUT -->
    <div class="p-4 border-t border-blue-900">
      <button
        @click="logout"
        class="w-full bg-red-600 hover:bg-red-500 py-3 rounded-xl transition"
      >
        Logout
      </button>
    </div>

  </aside>

  <!-- MAIN -->
  <main class="flex-1 p-8 overflow-y-auto">

    <!-- HEADER -->
    <div class="flex flex-col md:flex-row justify-between gap-4 mb-8">
      <div>
        <h1 class="text-4xl font-bold">My Applications</h1>
        <p class="text-gray-400 mt-2">
          Manage and track all scholarship applications
        </p>
      </div>

      <input
        v-model="search"
        placeholder="Search applications..."
        class="bg-slate-900 border border-blue-800 px-4 py-3 rounded-xl w-full md:w-80"
      />
    </div>

    <!-- STATISTICS -->
    <div class="grid md:grid-cols-4 gap-5 mb-8">

      <div class="bg-slate-900 border border-blue-900 p-5 rounded-2xl">
        <p class="text-gray-400">Total Applications</p>
        <h2 class="text-3xl font-bold mt-2">
          {{ applications.length }}
        </h2>
      </div>

      <div class="bg-slate-900 border border-yellow-800 p-5 rounded-2xl">
        <p class="text-yellow-400">Pending</p>
        <h2 class="text-3xl font-bold mt-2">
          {{ count('pending') }}
        </h2>
      </div>

      <div class="bg-slate-900 border border-green-800 p-5 rounded-2xl">
        <p class="text-green-400">Accepted</p>
        <h2 class="text-3xl font-bold mt-2">
          {{ count('accepted') }}
        </h2>
      </div>

      <div class="bg-slate-900 border border-red-800 p-5 rounded-2xl">
        <p class="text-red-400">Declined</p>
        <h2 class="text-3xl font-bold mt-2">
          {{ count('rejected') }}
        </h2>
      </div>

    </div>

    <!-- PROGRESS -->
    <div class="bg-slate-900 border border-blue-900 rounded-2xl p-6 mb-8">

      <div class="flex justify-between mb-2">
        <span>Success Rate</span>
        <span>{{ successRate }}%</span>
      </div>

      <div class="h-3 bg-slate-800 rounded-full overflow-hidden">
        <div
          class="h-full bg-green-500"
          :style="{ width: successRate + '%' }"
        ></div>
      </div>

    </div>

    <!-- FILTERS -->
    <div class="flex gap-3 flex-wrap mb-8">

      <button
        @click="selectedFilter='all'"
        class="px-4 py-2 rounded-xl"
        :class="selectedFilter==='all'
        ? 'bg-blue-700'
        : 'bg-slate-800'"
      >
        All
      </button>

      <button
        @click="selectedFilter='pending'"
        class="px-4 py-2 rounded-xl"
        :class="selectedFilter==='pending'
        ? 'bg-yellow-600'
        : 'bg-slate-800'"
      >
        Pending
      </button>

      <button
        @click="selectedFilter='accepted'"
        class="px-4 py-2 rounded-xl"
        :class="selectedFilter==='accepted'
        ? 'bg-green-600'
        : 'bg-slate-800'"
      >
        Accepted
      </button>

      <button
        @click="selectedFilter='rejected'"
        class="px-4 py-2 rounded-xl"
        :class="selectedFilter==='rejected'
        ? 'bg-red-600'
        : 'bg-slate-800'"
      >
        Rejected
      </button>

    </div>

    <!-- TABLE -->
    <div
      class="bg-slate-900 border border-blue-900 rounded-2xl overflow-hidden"
    >

      <table class="w-full">

        <thead class="bg-slate-800">
          <tr>
            <th class="text-left p-4">Scholarship</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Deadline</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-for="app in filteredApplications"
            :key="app.id"
            class="border-t border-slate-800 hover:bg-slate-800/40 transition"
          >

            <td class="p-4">
              <div>
                <p class="font-semibold">
                  {{ app.scholarshipName }}
                </p>

                <p class="text-gray-400 text-sm">
                  {{ app.university }}
                </p>
              </div>
            </td>

            <td>

              <span
                class="px-3 py-1 rounded-full text-xs font-bold"
                :class="statusClass(app.status)"
              >
                {{ app.status }}
              </span>

            </td>

            <td class="text-cyan-400 font-semibold">
              {{ app.amount }}
            </td>

            <td>
              {{ formatDate(app.deadline) }}
            </td>

            <td>
              <button
                @click="viewApplication(app)"
                class="bg-blue-700 px-3 py-1 rounded-lg hover:bg-blue-600"
              >
                View
              </button>
            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <!-- RECENT ACTIVITY -->
    <div
      class="bg-slate-900 border border-blue-900 rounded-2xl p-6 mt-8"
    >

      <h2 class="text-xl font-bold mb-4">
        Recent Activity
      </h2>

      <div
        v-for="app in applications.slice(0,5)"
        :key="app.id"
        class="border-b border-slate-800 py-3"
      >
        Applied for
        <span class="text-blue-400">
          {{ app.scholarshipName }}
        </span>
      </div>

    </div>

  </main>

  <!-- MODAL -->
  <div
    v-if="selectedApp"
    class="fixed inset-0 bg-black/70 flex justify-center items-center p-4"
  >

    <div
      class="bg-slate-900 border border-blue-800 rounded-2xl p-8 w-full max-w-lg"
    >

      <h2 class="text-2xl font-bold mb-4">
        {{ selectedApp.scholarshipName }}
      </h2>

      <p class="mb-2">
        University:
        {{ selectedApp.university }}
      </p>

      <p class="mb-2">
        Amount:
        {{ selectedApp.amount }}
      </p>

      <p class="mb-2">
        Status:
        {{ selectedApp.status }}
      </p>

      <p class="mb-6">
        Deadline:
        {{ formatDate(selectedApp.deadline) }}
      </p>

      <button
        @click="selectedApp = null"
        class="bg-blue-700 px-4 py-2 rounded-lg"
      >
        Close
      </button>

    </div>

  </div>

</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const userEmail = ref('')
const applications = ref([])
const selectedFilter = ref('all')
const search = ref('')
const selectedApp = ref(null)

onMounted(() => {
  userEmail.value =
    localStorage.getItem('email') || 'Guest User'

  applications.value =
    JSON.parse(localStorage.getItem('applications')) || []
})

const filteredApplications = computed(() => {

  let filtered = applications.value

  if (selectedFilter.value !== 'all') {
    filtered = filtered.filter(
      app => app.status === selectedFilter.value
    )
  }

  if (search.value) {
    filtered = filtered.filter(app =>
      app.scholarshipName
        .toLowerCase()
        .includes(search.value.toLowerCase())
    )
  }

  return filtered
})

const count = (status) =>
  applications.value.filter(
    app => app.status === status
  ).length

const successRate = computed(() => {

  if (!applications.value.length) return 0

  return Math.round(
    (count('accepted') /
      applications.value.length) * 100
  )
})

const statusClass = (status) => ({
  pending:
    'bg-yellow-500/20 text-yellow-300',
  accepted:
    'bg-green-500/20 text-green-300',
  rejected:
    'bg-red-500/20 text-red-300',
  applied:
    'bg-blue-500/20 text-blue-300'
}[status])

const formatDate = date =>
  new Date(date).toLocaleDateString()

const viewApplication = (app) => {
  selectedApp.value = app
}

const logout = () => {
  localStorage.removeItem('email')
  localStorage.removeItem('authenticated')
  router.push('/login')
}
</script>