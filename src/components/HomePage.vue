<template>
  <div class="home-content">
    <section id="hero" class="home-hero">
      <Hero @go-contact="$emit('go-contact')" />
    </section>
    <Services />
    <AutomationFeature />
    <Pricing />
    <Partners />
    <Work />
    <About />
    <InsightsPreview />
    <Contact />
  </div>
</template>

<script setup>
import Hero from "./Hero.vue";
import Services from "./Services.vue";
import AutomationFeature from "./AutomationFeature.vue";
import Pricing from "./Pricing.vue";
import Partners from "./Partners.vue";
import Work from "./Work.vue";
import About from "./About.vue";
import InsightsPreview from "./InsightsPreview.vue";
import Contact from "./Contact.vue";

defineEmits(["go-contact"]);
</script>
