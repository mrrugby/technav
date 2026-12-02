<template>
<<<<<<< HEAD
  <section class="hero-copy" aria-label="Hero">
    <p class="eyebrow">TaifaDevs • Nairobi, Kenya</p>

    <h1>Helping businesses in Kenya build a stronger online presence.</h1>

    <p class="lead">
      From simple business websites to custom systems, we build clean, reliable solutions with clear pricing and support
      you can rely on.
    </p>

    <div class="cta-row">
      <button class="submit" type="button" @click="handleClick">
        Let’s build your website
      </button>

      <a class="secondary-cta" href="#pricing">
        View pricing →
      </a>
    </div>

    <p class="tiny-note">
      Whether you’re just starting out or growing your business, we’ll help you build something solid and professional.
    </p>
  </section>
=======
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
>>>>>>> dev
</template>

<script setup>
const emit = defineEmits(["go-contact"]);

function handleClick() {
  emit("go-contact");
}
<<<<<<< HEAD
</script>
=======
</script>
>>>>>>> dev
