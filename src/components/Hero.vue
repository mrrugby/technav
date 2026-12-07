<template>
  <div class="hero-layout">
    <section class="hero-copy" aria-label="Hero">
      <h1>Websites, systems and automation <span class="hero-heading-accent">for businesses that want more customers and less admin.</span></h1>

      <p class="lead">
        Built for Nairobi businesses. Websites from KES 25,000, live in 3–7 days. We help stores, clinics, agencies,
        schools and service providers handle WhatsApp enquiries, M-Pesa payments and the work behind each sale.
      </p>

      <div class="cta-row">
        <a class="submit" :href="whatsappLink" target="_blank" rel="noopener">Get a quote on WhatsApp <span aria-hidden="true">↗</span></a>
        <a class="secondary-cta" href="/pricing/">See pricing <span aria-hidden="true">→</span></a>
      </div>
      <ul class="proof-strip" aria-label="Project details">
        <li>From KES 25,000</li><li>Live in 3–7 days</li><li>30 days of free fixes</li><li>M-Pesa ready</li>
      </ul>
    </section>

    <aside class="service-snapshot" aria-labelledby="snapshot-title">
      <h2 id="snapshot-title">What we build</h2>
      <p class="snapshot-intro">We help Nairobi businesses turn more WhatsApp enquiries into customers, accept payments and spend less time on repeat admin.</p>

      <div class="snapshot-list">
        <a class="snapshot-item" href="/services/web-development/">
          <span class="snapshot-number">01</span>
          <span><strong>Web Design & Development</strong><small>Professional websites and web
              applications.</small></span>
          <span class="snapshot-arrow" aria-hidden="true">↗</span>
        </a>
        <a class="snapshot-item" href="/services/ai-automation/">
          <span class="snapshot-number">02</span>
          <span><strong>AI & Business Automation</strong><small>Capture enquiries and follow up without copying details by hand.</small></span>
          <span class="snapshot-arrow" aria-hidden="true">↗</span>
        </a>
        <a class="snapshot-item" href="/services/app-development/">
          <span class="snapshot-number">03</span>
          <span><strong>Apps & Software</strong><small>Useful tools shaped around business needs.</small></span>
          <span class="snapshot-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <a class="snapshot-footer" href="/services/">Explore all services <span aria-hidden="true">→</span></a>
    </aside>
  </div>
</template>

<script setup>
const whatsappLink = "https://wa.me/254704210555?text=Hi%20TaifaDevs%2C%20I%27d%20like%20help%20with%3A%20";
</script>
