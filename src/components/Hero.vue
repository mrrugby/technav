<template>
  <div class="hero-layout">
    <section class="hero-copy" aria-label="Hero">
      <h1>Technology that moves <span>your business forward.</span></h1>

      <p class="lead">
        We help businesses in Kenya build better digital experiences, develop custom software and automate everyday
        operations using AI.
      </p>

      <div class="cta-row">
        <button class="submit" type="button" @click="handleClick">
          Start a Project <span aria-hidden="true">↗</span>
        </button>

        <a class="secondary-cta" href="#services">
          Explore Our Services <span aria-hidden="true">→</span>
        </a>
      </div>

      <p class="tiny-note">
        Practical technology for small and growing businesses.
      </p>
    </section>

    <aside class="service-snapshot" aria-labelledby="snapshot-title">
      <h2 id="snapshot-title">What we build</h2>
      <p class="snapshot-intro">Websites, software and automation built around your business.</p>

      <div class="snapshot-list">
        <a class="snapshot-item" href="/services/web-development/">
          <span class="snapshot-number">01</span>
          <span><strong>Web Design & Development</strong><small>Professional websites and web
              applications.</small></span>
          <span class="snapshot-arrow" aria-hidden="true">↗</span>
        </a>
        <a class="snapshot-item" href="/services/ai-automation/">
          <span class="snapshot-number">02</span>
          <span><strong>AI & Business Automation</strong><small>Reduce repetitive work with practical
              workflows.</small></span>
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
const emit = defineEmits(["go-contact"]);

function handleClick() {
  emit("go-contact");
}
</script>
