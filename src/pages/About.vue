<script setup>
import { ref } from 'vue'
import scholarshipBg from '../assets/scholarship-bg1.jpg'
</script>

<template>
  <div class="bg-slate-950 text-white">

    <!-- HERO -->
    <section
      class="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      :style="{ backgroundImage: `url(${scholarshipBg})` }"
    >
      <div class="absolute inset-0 bg-black/70"></div>

      <div class="relative z-10 text-center max-w-5xl px-6">

        <h1 class="text-5xl md:text-7xl font-extrabold mb-6">
          Unlock Your Future 🎓
        </h1>

        <p class="text-xl md:text-2xl text-gray-300 mb-8">
          Find scholarships, apply online, and achieve your academic dreams globally.
        </p>

        <!-- BUTTONS (ALL FIXED TO /scholarships) -->
        <div class="flex flex-col md:flex-row gap-4 justify-center mb-12">

          <RouterLink
            to="/scholarships"
            class="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold transition shadow-lg text-center"
          >
            Explore Scholarships
          </RouterLink>

          <RouterLink
            to="/scholarships"
            class="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-xl font-bold transition shadow-lg text-center"
          >
            Start Application
          </RouterLink>

        </div>

        <!-- STATS -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

          <div class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
            <h2 class="text-3xl font-bold">1500+</h2>
            <p class="text-gray-300">Scholarships</p>
          </div>

          <div class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
            <h2 class="text-3xl font-bold">$50M+</h2>
            <p class="text-gray-300">Funding</p>
          </div>

          <div class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
            <h2 class="text-3xl font-bold">10K+</h2>
            <p class="text-gray-300">Students</p>
          </div>

          <div class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
            <h2 class="text-3xl font-bold">50+</h2>
            <p class="text-gray-300">Countries</p>
          </div>

        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="py-20 px-6 max-w-6xl mx-auto">

      <h2 class="text-4xl font-bold text-center mb-12">
        Why Choose Our Platform?
      </h2>

      <div class="grid md:grid-cols-3 gap-8">

        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:scale-105 transition">
          <h3 class="text-xl font-bold mb-3">Easy Application</h3>
          <p class="text-gray-400">
            Apply to scholarships in just a few clicks with a simple process.
          </p>
        </div>

        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:scale-105 transition">
          <h3 class="text-xl font-bold mb-3">Verified Opportunities</h3>
          <p class="text-gray-400">
            All scholarships are verified and updated regularly.
          </p>
        </div>

        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:scale-105 transition">
          <h3 class="text-xl font-bold mb-3">Global Access</h3>
          <p class="text-gray-400">
            Opportunities from universities around the world.
          </p>
        </div>

      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 text-center bg-gradient-to-r from-blue-900 to-sky-600">

      <h2 class="text-4xl font-bold mb-4">
        Start Your Scholarship Journey Today
      </h2>

      <p class="text-lg text-gray-200 mb-8">
        Thousands of students are already applying — don’t miss your chance.
      </p>

      <RouterLink
        to="/scholarships"
        class="bg-white text-black px-10 py-4 rounded-xl font-bold hover:bg-gray-200 transition inline-block"
      >
        Get Started
      </RouterLink>

    </section>

  </div>
</template>