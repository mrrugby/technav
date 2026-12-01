<template>
<<<<<<< HEAD
  <section id="projects" class="projects" aria-label="Work">
=======
  <section id="projects" class="projects" aria-label="Our work">
>>>>>>> dev
    <div class="projects-header">
      <h2 style="font-size: 25px;">Work</h2>

      <div class="tabs">
        <button :class="{ active: activeTab === 'ongoing' }" @click="activeTab = 'ongoing'">
<<<<<<< HEAD
          Ongoing.
        </button>
        <button :class="{ active: activeTab === 'projects' }" @click="activeTab = 'projects'">
          Projects.
=======
          In progress.
        </button>
        <button :class="{ active: activeTab === 'projects' }" @click="activeTab = 'projects'">
          Selected work.
>>>>>>> dev
        </button>


      </div>
    </div>

<<<<<<< HEAD
    <div class="project-list">
=======
    <div class="project-list work-grid">
>>>>>>> dev
      <a class="project" :class="{ featured: p.featured }" :href="p.url" target="_blank" rel="noopener"
        v-for="p in displayedProjects" :key="p.url" v-memo="[p.url]">
        <div class="project-title">{{ p.name }}
          <span v-if="p.featured" class="badge">Featured</span>
        </div>
        <div class="project-meta">{{ p.note }}</div>
      </a>
    </div>

<<<<<<< HEAD
    <p class="tiny-note" v-if="activeTab === 'projects'">
      Debtly was built to help small businesses track credit without complicated setups. That’s the TaifaDevs spirit.
    </p>

    <p class="tiny-note" v-else>
      I am currently working on these projects, feel free to follow along, click on the projects to view live builds.
=======
    <p v-if="activeTab === 'ongoing'" class="tiny-note">
      Work that is still in progress. Visit a live project to see it online.
>>>>>>> dev
    </p>
  </section>
</template>
<script setup>
import { ref, computed } from "vue";
const activeTab = ref("projects");
const projects = [
  {
<<<<<<< HEAD
    name: "Portfolio",
    url: "https://portfolio.technav.store",
    note: "Conversational CV",
=======
    name: "Auriva Bookkeeping",
    url: "https://aurivabookkeeping.com/",
    note: "Website for bookkeeping, payroll, VAT support and financial analysis.",
  },
  {
    name: "Big Spender Events",
    url: "https://bigspender.site",
    note: "Events website for sharing the brand and helping clients get in touch.",
  },
  {
    name: "Debtly",
    url: "https://deni-tracker.vercel.app/",
    note: "Credit tracking tool for small businesses managing customer balances.",
    featured: true,
  },
  {
    name: "Ingo Tenant Tracker",
    url: "https://ingo-git-dev-snjshakas-projects.vercel.app/",
    note: "Tenant tracking project with M-Pesa payment integration work in progress.",
  },
  {
    name: "Portfolio",
    url: "https://portfolio.technav.store",
    note: "Conversational CV and portfolio experience.",
>>>>>>> dev
  },
  {
    name: "CouncilCare",
    url: "https://councilcare.onrender.com/",
    note: "Django-based system for IT repair request management across departments.",
  },
  {
<<<<<<< HEAD
    name: "Debtly",
    url: "https://deni-tracker.vercel.app/",
    note: "A lightweight credit tracking system built for small businesses. Designed to replace manual notebooks and reduce payment confusion.",
    featured: true
  },
  {
=======
>>>>>>> dev
    name: "MiniPay",
    url: "https://github.com/mrrugby/minipay",
    note: "Simple M-Pesa + Django payment gateway project.",
  },
];
const ongoingProjects = [
  {
<<<<<<< HEAD
    name: "AurivaLtd",
    url: "https://aurivabookkeeping.com/",
    note: "setting up email autoreply using resend",
  },
  {
    name: "ingo Tenant Tracker",
    url: "https://ingo-git-dev-snjshakas-projects.vercel.app/",
    note: "wiring up mpesa to receive payment data"
=======
    name: "Ingo Tenant Tracker",
    url: "https://ingo-git-dev-snjshakas-projects.vercel.app/",
    note: "Tenant tracking with M-Pesa payment integration work in progress.",
>>>>>>> dev
  }
];


const displayedProjects = computed(() => {
  return activeTab.value === "projects"
    ? projects
    : ongoingProjects;

});


<<<<<<< HEAD
</script>
=======
</script>
>>>>>>> dev
