<template>
  <section id="projects" class="projects" aria-label="Our work">
    <div class="projects-header">
      <h2 style="font-size: 25px;">Work</h2>

      <div class="tabs">
        <button :class="{ active: activeTab === 'ongoing' }" @click="activeTab = 'ongoing'">
          In progress.
        </button>
        <button :class="{ active: activeTab === 'projects' }" @click="activeTab = 'projects'">
          Selected work.
        </button>


      </div>
    </div>

    <div class="project-list work-grid">
      <a class="project" :class="{ featured: p.featured }" :href="p.url" target="_blank" rel="noopener"
        v-for="p in displayedProjects" :key="p.url" v-memo="[p.url]">
        <div class="project-title">{{ p.name }}
          <span v-if="p.featured" class="badge">Featured</span>
        </div>
        <div class="project-meta">{{ p.note }}</div>
      </a>
    </div>

    <p v-if="activeTab === 'ongoing'" class="tiny-note">
      Work that is still in progress. Visit a live project to see it online.
    </p>
  </section>
</template>
<script setup>
import { ref, computed } from "vue";
const activeTab = ref("projects");
const projects = [
  {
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
  },
  {
    name: "CouncilCare",
    url: "https://councilcare.onrender.com/",
    note: "Django-based system for IT repair request management across departments.",
  },
  {
    name: "MiniPay",
    url: "https://github.com/mrrugby/minipay",
    note: "Simple M-Pesa + Django payment gateway project.",
  },
];
const ongoingProjects = [
  {
    name: "Ingo Tenant Tracker",
    url: "https://ingo-git-dev-snjshakas-projects.vercel.app/",
    note: "Tenant tracking with M-Pesa payment integration work in progress.",
  }
];


const displayedProjects = computed(() => {
  return activeTab.value === "projects"
    ? projects
    : ongoingProjects;

});


</script>
