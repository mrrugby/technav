<template>
  <section id="automation" class="projects automation-feature">
    <p class="section-kicker">Featured service</p>
    <h2>Work smarter with AI and automation.</h2>
    <p class="section-intro">Your business shouldn't spend valuable time on tasks that could be handled automatically. We build intelligent workflows that help businesses manage enquiries, process information, connect applications and simplify repetitive operations.</p>
    <div class="use-case-grid">
      <article v-for="item in examples" :key="item.challenge" class="project use-case-card">
        <h3>{{ item.challenge }}</h3>
        <p>{{ item.approach }}</p>
      </article>
    </div>
    <p class="tiny-note">Examples of possible solutions, based on each business's requirements.</p>
    <a class="submit" href="/services/ai-automation/">Explore AI Automation <span aria-hidden="true">↗</span></a>
  </section>
</template>

<script setup>
const examples = [
  { challenge: "Too many customer enquiries", approach: "Automated enquiry capture and follow-ups." },
  { challenge: "Repetitive document work", approach: "AI-assisted extraction and organisation for human review." },
  { challenge: "Manual data entry", approach: "Automated data collection between connected tools." },
  { challenge: "Missed follow-ups", approach: "Reminders and notifications tied to agreed workflows." },
];
</script>
