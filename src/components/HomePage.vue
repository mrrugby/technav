<template>
  <div class="home-content">
    <section id="hero" class="home-hero">
      <Hero @go-contact="$emit('go-contact')" />
    </section>
    <Services />
    <Work />
    <Pricing />
    <About />
    <InsightsPreview />
    <section class="projects contact-teaser">
      <p class="section-kicker">Contact</p>
      <h2>Tell us what you want to make easier.</h2>
      <p class="section-intro">Based in Nairobi, we can meet in person or talk over WhatsApp.</p>
      <a class="submit" href="/contact/">Get in touch <span aria-hidden="true">↗</span></a>
    </section>
  </div>
</template>

<script setup>
import Hero from "./Hero.vue";
import Services from "./Services.vue";
import Pricing from "./Pricing.vue";
import Work from "./Work.vue";
import About from "./About.vue";
import InsightsPreview from "./InsightsPreview.vue";

defineEmits(["go-contact"]);
</script>
