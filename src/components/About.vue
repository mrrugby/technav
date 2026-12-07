<template>
  <section id="about" class="projects about-section">
    <p class="section-kicker">About TaifaDevs</p>
    <h2>Technology should make running a business easier.</h2>
    <div class="about-teaser-layout">
      <img class="founder-photo founder-photo-teaser" :src="founderImage"
        alt="Shaka Senaji, founder of TaifaDevs, a web developer in Nairobi." width="1024" height="1536" loading="lazy"
        @error="$event.currentTarget.hidden = true" />
      <div>
        <p class="section-intro">I'm Shaka Senaji. I build websites and software for businesses in Nairobi, with
          clear scopes and direct communication from planning to handover.</p>
        <a class="submit" href="/about/">More about me <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
</template>

<script setup>
const founderImage = "/founder-shaka-senaji-taifa-devs.webp";
</script>
