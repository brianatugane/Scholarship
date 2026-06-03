<script setup>
import scholarshipBg from '../assets/scholarship-bg.jpg'
</script>

<template>
  <section
    class="relative min-h-screen bg-cover bg-center flex items-center justify-center"
    :style="{ backgroundImage: `url(${scholarshipBg})` }"
  >
    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-black/60"></div>

    <!-- Content -->
    <div
      class="relative z-10 max-w-4xl mx-auto text-center px-6 py-12 bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl"
    >
      <h1 class="text-5xl md:text-6xl font-extrabold text-white mb-4">
        Scholarship Portal
      </h1>

      <p class="text-xl text-gray-200 mb-8">
        Discover opportunities, apply online, and build your future through education.
      </p>

      <!-- Buttons -->
      <div class="flex flex-col md:flex-row gap-4 justify-center mb-10">
        <RouterLink
          to="/scholarships"
          class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition"
        >
          Browse Scholarships
        </RouterLink>

        <RouterLink
          to="/apply"
          class="bg-white hover:bg-gray-100 text-gray-900 px-8 py-3 rounded-xl font-bold transition"
        >
          Apply Now
        </RouterLink>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 gap-6 text-white">
        <div>
          <h2 class="text-3xl font-bold">500+</h2>
          <p class="text-gray-300">Scholarships</p>
        </div>

        <div>
          <h2 class="text-3xl font-bold">$10M+</h2>
          <p class="text-gray-300">Funding</p>
        </div>

        <div>
          <h2 class="text-3xl font-bold">5K+</h2>
          <p class="text-gray-300">Students</p>
        </div>
      </div>
    </div>
  </section>
</template>