<template>
  <div class="home-content">
    <section id="hero" class="home-hero">
      <Hero @go-contact="$emit('go-contact')" />
    </section>
    <Work />
    <Pricing />
    <About />
    <InsightsPreview />
    <AutomationFeature />
    <section class="projects home-process" aria-labelledby="home-process-title">
      <p class="section-kicker">How it works</p>
      <h2 id="home-process-title">A clear path from first message to launch.</h2>
      <ol class="home-process-grid">
        <li><span>01</span><h3>Tell me what you need</h3><p>Share the work you want your website or system to do.</p></li>
        <li><span>02</span><h3>I reply with a quote</h3><p>I ask any follow-up questions and send a clear scope and price.</p></li>
        <li><span>03</span><h3>Build and review</h3><p>We review the work at agreed points before launch.</p></li>
        <li><span>04</span><h3>Launch and support</h3><p>Your project launches with 30 days of free fixes.</p></li>
      </ol>
    </section>
    <section class="projects home-faq faq" aria-labelledby="home-faq-title">
      <p class="section-kicker">FAQs</p>
      <h2 id="home-faq-title">A few things people ask first.</h2>
      <details><summary>How much does a website cost?</summary><p>Websites start at KES 25,000. The final quote depends on the pages, content and features you need. See the <a href="/pricing/">full pricing</a>.</p></details>
      <details><summary>How long does a website take?</summary><p>A starter website usually takes 3–7 days after the content and required access are ready. Larger sites and systems take longer.</p></details>
      <details><summary>Can you add M-Pesa payments?</summary><p>Where the platform and payment gateway support it, we can scope M-Pesa STK Push or till and paybill instructions. Gateway charges and approvals are separate.</p></details>
      <details><summary>What support is included after launch?</summary><p>Website packages include 30 days of free fixes for issues in the delivered scope.</p></details>
    </section>
    <section class="projects contact-teaser">
      <p class="section-kicker">Start a project</p>
      <h2>Tell me what you want to make easier.</h2>
      <p class="section-intro">I’m based in Nairobi and can meet in person or work over WhatsApp.</p>
      <a class="submit" :href="whatsappLink" target="_blank" rel="noopener">Get a quote on WhatsApp <span aria-hidden="true">↗</span></a>
      <a class="secondary-cta home-contact-link" href="/contact/#contact-form-title">Or use the contact form <span aria-hidden="true">→</span></a>
    </section>
  </div>
</template>

<script setup>
import Hero from "./Hero.vue";
import AutomationFeature from "./AutomationFeature.vue";
import Pricing from "./Pricing.vue";
import Work from "./Work.vue";
import About from "./About.vue";
import InsightsPreview from "./InsightsPreview.vue";

defineEmits(["go-contact"]);
const whatsappLink = "https://wa.me/254704210555?text=Hi%20TaifaDevs%2C%20I%27d%20like%20help%20with%3A%20";
</script>
