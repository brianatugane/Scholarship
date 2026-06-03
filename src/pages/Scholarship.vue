<template>
  <section class="min-h-screen bg-slate-950 text-white">

    <!-- Header -->
    <div class="bg-gradient-to-r from-blue-950 to-blue-800 text-center py-12 shadow-lg">
      <h1 class="text-4xl font-bold">Scholarship Opportunities</h1>
      <p class="text-blue-200 mt-2 text-sm">
        Apply to top African & global universities
      </p>
    </div>

    <!-- Search -->
    <div class="max-w-4xl mx-auto px-4 mt-8">
      <input
        v-model="search"
        type="text"
        placeholder="Search schools or scholarships..."
        class="w-full p-3 rounded-lg bg-slate-900 border border-blue-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>

    <!-- Cards -->
    <div class="max-w-6xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      <div
        v-for="school in filteredSchools"
        :key="school.name"
        class="bg-slate-900 border border-blue-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg"
      >
        <img :src="school.image" class="w-full h-40 object-cover" />

        <div class="p-5">
          <h2 class="text-xl font-bold text-blue-300">
            {{ school.name }}
          </h2>

          <p class="text-gray-300 text-sm mt-2">
            {{ school.description }}
          </p>

          <div class="mt-4 flex justify-between items-center">
            <span class="text-blue-400 font-semibold">
              Deadline: {{ school.deadline }}
            </span>
          </div>

          <button
            class="mt-4 w-full bg-blue-700 hover:bg-blue-600 text-white py-2 rounded-lg transition"
          >
            Apply Now
          </button>
        </div>
      </div>

    </div>

  </section>
</template>

<script>
export default {
  data() {
    return {
      search: "",
      schools: [
        // 🌍 Global schools
        {
          name: "Harvard University",
          description: "Full scholarship for international students in the USA.",
          deadline: "Dec 2026",
          image: "https://source.unsplash.com/400x250/?harvard"
        },
        {
          name: "Oxford University",
          description: "Partial & full scholarships for global students.",
          deadline: "Jan 2027",
          image: "https://source.unsplash.com/400x250/?oxford"
        },

        // 🌍 African universities
        {
          name: "University of Cape Town (South Africa)",
          description: "Top African university with full & partial scholarships.",
          deadline: "Nov 2026",
          image: "https://source.unsplash.com/400x250/?cape-town,university"
        },
        {
          name: "University of Nairobi (Kenya)",
          description: "Scholarships for science, engineering, and business.",
          deadline: "Oct 2026",
          image: "https://source.unsplash.com/400x250/?nairobi,university"
        },
        {
          name: "University of Rwanda",
          description: "Government scholarships for local and international students.",
          deadline: "Dec 2026",
          image: "https://source.unsplash.com/400x250/?rwanda,university"
        },
        {
          name: "Makerere University (Uganda)",
          description: "One of Africa’s oldest universities with funding programs.",
          deadline: "Jan 2027",
          image: "https://source.unsplash.com/400x250/?uganda,university"
        }
      ]
    };
  },

  computed: {
    filteredSchools() {
      return this.schools.filter(school =>
        school.name.toLowerCase().includes(this.search.toLowerCase())
      );
    }
  }
};
</script>