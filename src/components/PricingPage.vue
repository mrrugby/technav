<template>
  <article class="projects pricing-page">
    <p class="section-kicker">Pricing</p>
    <h1>Website &amp; Software Pricing in Kenya</h1>
    <p class="lead">Website projects start at KES 25,000. The final price depends on pages, content, integrations and the work your business needs the site or system to do.</p>
    <div class="project-list pricing-grid">
      <section class="project pricing-tier">
        <h2 class="project-title">Starter Website — KES 25,000</h2>
        <p class="project-meta">For a small business or personal brand that needs a clear first website.</p>
        <ul><li>1–3 pages: Home, About and Contact</li><li>Responsive mobile layout</li><li>WhatsApp contact link</li><li>Contact form</li><li>SEO setup: page titles and descriptions, sitemap, Search Console setup and image optimisation</li><li>One revision round</li><li>30 days of free fixes after launch</li></ul>
      </section>
      <section class="project highlight pricing-tier">
        <h2 class="project-title">Business Website — KES 40,000–70,000</h2>
        <p class="project-meta">For an established business that needs more pages and a stronger online presence.</p>
        <ul><li>Up to 6 pages</li><li>Custom layout based on your brand</li><li>SEO setup: page titles and descriptions, sitemap, Search Console setup and image optimisation</li><li>Basic analytics setup</li><li>Two revision rounds</li><li>30 days of free fixes after launch</li></ul>
      </section>
      <section class="project pricing-tier">
        <h2 class="project-title">Business System — From KES 80,000</h2>
        <p class="project-meta">For a workflow that needs more than a spreadsheet or disconnected tools.</p>
        <ul><li>A system that tracks what customers owe you and sends reminders</li><li>Customer, stock, sales or order records</li><li>Requirements call and agreed feature scope</li><li>Secure sign-in where required</li><li>Training and handover</li><li>30 days of free fixes after launch</li></ul>
      </section>
      <section class="project pricing-tier">
        <h2 class="project-title">E-commerce &amp; Payments — From KES 120,000</h2>
        <p class="project-meta">For a product business that wants to display a catalogue and manage orders online.</p>
        <ul><li>Product catalogue, cart and checkout</li><li>Order management and admin dashboard</li><li>M-Pesa STK Push through Daraja where supported, or till/paybill payment instructions</li><li>Staff training and handover</li><li>30 days of free fixes after launch</li></ul>
      </section>
    </div>
    <p class="tiny-note">A revision round is one combined list of changes to the agreed design or copy. New pages, features or a change in direction are scoped separately. Domain, hosting, platform subscriptions, transaction fees, API use and advertising budgets are paid to third-party providers unless the proposal says otherwise.</p>
    <section class="faq" aria-labelledby="pricing-faq-title">
      <h2 id="pricing-faq-title">Frequently asked questions</h2>
      <details v-for="faq in faqs" :key="faq.question"><summary>{{ faq.question }}</summary><p>{{ faq.answer }}</p></details>
    </section>
    <section class="projects service-cta">
      <h2>Need a clear quote for your project?</h2>
      <p class="section-intro">Tell us what you want the website or system to do and we’ll outline the scope and cost.</p>
      <a class="submit" href="/contact/">Get a quote <span aria-hidden="true">↗</span></a>
    </section>
  </article>
</template>

<script setup>
import { pricingFaqs as faqs } from "../content/pricing.js";
</script>
