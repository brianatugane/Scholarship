<template>
  <section class="min-h-screen bg-slate-950 text-white">

    <!-- HERO -->
    <div class="relative overflow-hidden bg-gradient-to-r from-blue-950 via-indigo-900 to-blue-800 py-20">

      <div class="absolute inset-0 opacity-20">
        <div class="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl -top-20 -left-20"></div>
        <div class="absolute w-96 h-96 bg-indigo-500 rounded-full blur-3xl bottom-0 right-0"></div>
      </div>

      <div class="relative text-center px-4">
        <h1 class="text-5xl md:text-6xl font-extrabold mb-4">
          Global Scholarships
        </h1>

        <p class="text-lg text-blue-200 max-w-2xl mx-auto">
          Discover world-class scholarship opportunities from top universities
          across Africa, Europe, and North America.
        </p>

        <div class="mt-8 flex justify-center gap-4 flex-wrap">
          <div class="bg-slate-900/50 px-6 py-3 rounded-xl">
            🎓 500+ Scholarships
          </div>

          <div class="bg-slate-900/50 px-6 py-3 rounded-xl">
            🌍 50+ Countries
          </div>

          <div class="bg-slate-900/50 px-6 py-3 rounded-xl">
            💰 Fully Funded
          </div>
        </div>
      </div>
    </div>

    <!-- SEARCH -->
    <div class="max-w-5xl mx-auto px-4 mt-10">

      <div class="relative">
        <input
          v-model="search"
          type="text"
          placeholder="Search universities..."
          class="w-full p-4 pl-12 rounded-xl bg-slate-900 border border-blue-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <span class="absolute left-4 top-4 text-gray-400">
          🔍
        </span>
      </div>

    </div>

    <!-- UNIVERSITIES -->
    <div class="max-w-7xl mx-auto p-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

      <div
        v-for="school in filteredSchools"
        :key="school.name"
        class="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition duration-300 shadow-xl"
      >

        <!-- IMAGE -->
        <div class="relative overflow-hidden">

          <img
            :src="school.image"
            :alt="school.name"
            class="w-full h-60 object-cover hover:scale-110 transition duration-700"
          />

          <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>

          <span
            class="absolute top-4 right-4 bg-blue-600 px-3 py-1 rounded-full text-xs font-bold"
          >
            {{ school.country }}
          </span>

          <h2
            class="absolute bottom-4 left-4 text-2xl font-bold"
          >
            {{ school.name }}
          </h2>

        </div>

        <!-- CONTENT -->
        <div class="p-6">

          <p class="text-gray-300 mb-4">
            {{ school.description }}
          </p>

          <div class="space-y-2 text-sm">

            <div class="flex justify-between">
              <span class="text-gray-400">Scholarship</span>
              <span class="text-green-400 font-bold">
                {{ school.amount }}
              </span>
            </div>

            <div class="flex justify-between">
              <span class="text-gray-400">Deadline</span>
              <span class="text-yellow-400">
                {{ school.deadline }}
              </span>
            </div>

          </div>

          <a
            :href="school.link"
            target="_blank"
            class="block text-center mt-6 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-semibold transition"
          >
            Apply Now →
          </a>

        </div>

      </div>

    </div>

  </section>
</template>

<script>
import harvard from "../assets/harvard.jpg";
import oxford from "../assets/oxford.jpg";
import capeTown from "../assets/capetown.jpg";
import nairobi from "../assets/nairobi.jpg";
import alu from "../assets/alu.jpg";
import makerere from "../assets/makerere.jpg";

export default {
  data() {
    return {
      search: "",

      schools: [
        {
          name: "Harvard University",
          country: "USA 🇺🇸",
          description:
            "Need-based scholarships and financial aid for international students.",
          amount: "Fully Funded",
          deadline: "Dec 2026",
          image: harvard,
          link: "https://www.harvard.edu"
        },

        {
          name: "Oxford University",
          country: "UK 🇬🇧",
          description:
            "Rhodes and Clarendon scholarships available for outstanding students.",
          amount: "Up to 100%",
          deadline: "Jan 2027",
          image: oxford,
          link: "https://www.ox.ac.uk"
        },

        {
          name: "University of Cape Town",
          country: "South Africa 🇿🇦",
          description:
            "Leading African university offering numerous scholarship opportunities.",
          amount: "Full & Partial",
          deadline: "Nov 2026",
          image: capeTown,
          link: "https://www.uct.ac.za"
        },

        {
          name: "University of Nairobi",
          country: "Kenya 🇰🇪",
          description:
            "Scholarships in engineering, medicine and technology programs.",
          amount: "Partial Funding",
          deadline: "Oct 2026",
          image: nairobi,
          link: "https://www.uonbi.ac.ke"
        },

        {
          name: "African Leadership University",
          country: "Rwanda 🇷🇼",
          description:
            "Leadership-focused scholarships for future African innovators.",
          amount: "Fully Funded",
          deadline: "Dec 2026",
          image: alu,
          link: "https://www.alueducation.com"
        },

        {
          name: "Makerere University",
          country: "Uganda 🇺🇬",
          description:
            "Prestigious East African university with merit-based funding.",
          amount: "Full & Partial",
          deadline: "Jan 2027",
          image: makerere,
          link: "https://www.mak.ac.ug"
        }
      ]
    };
  },

  computed: {
    filteredSchools() {
      return this.schools.filter(
        school =>
          school.name
            .toLowerCase()
            .includes(this.search.toLowerCase()) ||
          school.country
            .toLowerCase()
            .includes(this.search.toLowerCase())
      );
    }
  }
};
</script>