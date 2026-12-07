<template>
  <article class="projects about-page">
    <p class="section-kicker">About</p>
    <h1>I'm Shaka Senaji, founder of TaifaDevs. I build websites and software for businesses in Nairobi.</h1>
    <p class="lead">I work directly with business owners to make their services easier to find, their enquiries easier
      to handle and their everyday systems easier to use.</p>
    <div class="founder-layout">
      <figure class="founder-photo-wrap">
        <div class="founder-photo-frame">
          <img class="founder-photo founder-photo-large" :src="founderImage"
            alt="Shaka Senaji, founder of TaifaDevs, a web developer in Nairobi." width="1024" height="1536"
            loading="lazy" @error="$event.currentTarget.hidden = true" />
        </div>
        <figcaption>Shaka Senaji · Founder, TaifaDevs</figcaption>
      </figure>
      <section class="about-story">
        <h2>Why I started TaifaDevs</h2>
        <p>I started TaifaDevs to help local businesses get a useful website or system without getting lost in technical
          choices. I focus on clear scope, direct communication and tools that fit the work a business already does.</p>
      </section>
    </div>
    <section class="about-story">
      <h2>What I build</h2>
      <p>I've built Auriva Bookkeeping's online presence, the Big Spender Events website and Debtly, a tool for tracking
        what customers owe. Each project starts with the business need and the people who will use it.</p>
      <p>TaifaDevs helps stores, clinics, agencies, schools and service providers get online, accept enquiries and
        reduce repeat admin with websites, business systems and automation.</p>
    </section>
    <section class="about-story">
      <h2>How I work</h2>
      <ul class="audience-list">
        <li>We agree what the project needs to do before choosing tools or features.</li>
        <li>I explain scope, timing and costs in a clear proposal.</li>
        <li>You review the work at agreed points and can raise changes before launch.</li>
        <li>I hand over the finished site or system and explain how to use it.</li>
      </ul>
    </section>
    <section class="about-story about-location">
      <h2>Based in Nairobi</h2>
      <p>I can meet in person or work over WhatsApp, depending on what suits your project.</p>
      <a class="submit" href="/contact/">Talk to me about your project <span aria-hidden="true">↗</span></a>
    </section>
  </article>
</template>

<script setup>
const founderImage = "/founder-shaka-senaji-taifa-devs.webp";
</script>
