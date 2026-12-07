<template>
    <article id="contact" class="projects contact-page">
        <p class="section-kicker">Contact</p>
        <h1>Contact TaifaDevs</h1>
        <p class="lead">I’m based in Nairobi, we can meet in person or work over WhatsApp. Tell me what you need and
            I’ll reply within one business day with questions or a quote.</p>

        <div class="contact-layout">
            <aside class="contact-profile">
                <img class="contact-profile-photo" :src="founderImage"
                    alt="Shaka Senaji, founder of TaifaDevs, a web developer in Nairobi." width="1024" height="1536"
                    loading="lazy" @error="$event.currentTarget.hidden = true" />
                <h2>Shaka Senaji</h2>
                <p>Founder, TaifaDevs</p>
                <p class="contact-reply-note">I reply within one business day.</p>
                <nav class="contact-method-list" aria-label="Contact methods">
                    <a class="contact-method contact-method-primary" :href="whatsappLink" target="_blank"
                        rel="noopener"><span>WhatsApp</span><small>Fastest · start a conversation</small></a>
                    <a class="contact-method"
                        href="mailto:taifa.devs@proton.me"><span>Email</span><small>taifa.devs@proton.me</small></a>
                    <a class="contact-method" href="tel:+254704210555"><span>Call</span><small>+254 704 210
                            555</small></a>
                </nav>
            </aside>

            <section class="contact-form-panel" aria-labelledby="contact-form-title">
                <h2 id="contact-form-title">Send me a project enquiry</h2>
                <form class="form" @submit.prevent="submitContact" aria-label="Contact form">
                    <label for="name">Your name</label>
                    <input id="name" v-model="contactName" type="text" placeholder="Your name" autocomplete="name"
                        required />
                    <label for="email">Your email</label>
                    <input id="email" v-model="contactEmail" type="email" placeholder="hello@example.com"
                        autocomplete="email" required />
                    <label id="service-label">Service <span>(optional)</span></label>
                    <div class="contact-service-picker" @focusout="handleServicePickerFocusout">
                        <button id="service" class="contact-service-trigger" type="button" role="combobox"
                            aria-labelledby="service-label" aria-haspopup="listbox"
                            aria-controls="contact-service-options" :aria-expanded="serviceMenuOpen"
                            @click="serviceMenuOpen = !serviceMenuOpen"
                            @keydown.escape.prevent="serviceMenuOpen = false"
                            @keydown.arrow-down.prevent="serviceMenuOpen = true">
                            <span>{{ serviceInterest || "Choose a service" }}</span>
                            <span class="contact-service-chevron" aria-hidden="true"></span>
                        </button>
                        <div v-if="serviceMenuOpen" id="contact-service-options" class="contact-service-options"
                            role="listbox" aria-labelledby="service-label">
                            <button class="contact-service-option" type="button" role="option"
                                :aria-selected="!serviceInterest" @click="selectService('')">Choose a service</button>
                            <button v-for="service in services" :key="service.slug" class="contact-service-option"
                                :class="{ 'is-selected': serviceInterest === service.shortTitle }" type="button"
                                role="option" :aria-selected="serviceInterest === service.shortTitle"
                                @click="selectService(service.shortTitle)">{{ service.shortTitle }}</button>
                        </div>
                    </div>
                    <label for="message">Message</label>
                    <textarea id="message" v-model="contactMessage"
                        placeholder="What would you like your website or system to do?" required></textarea>
                    <div class="form-honeypot" aria-hidden="true"><label for="website">Leave this empty</label><input
                            id="website" v-model="websiteField" type="text" name="website" tabindex="-1"
                            autocomplete="off" /></div>
                    <div class="contact-actions">
                        <button class="submit" type="submit" :disabled="contactStatus === 'sending'">
                            {{ contactStatus === 'sending' ? 'Sending…' : 'Send enquiry' }}
                        </button>
                    </div>
                    <p v-if="contactStatus === 'success'" class="form-status success" role="status">Thanks, your message
                        was sent. I’ll reply within one business day.</p>
                    <p v-if="contactStatus === 'error'" class="form-status error" role="alert">Something went wrong.
                        Please try again or contact me on WhatsApp.</p>
                </form>
            </section>
        </div>

        <section class="contact-next" aria-labelledby="contact-next-title">
            <p class="section-kicker">What happens next</p>
            <h2 id="contact-next-title">Three simple steps.</h2>
            <ol class="home-process-grid">
                <li><span>01</span>
                    <h3>I review your enquiry</h3>
                    <p>I reply within one business day with questions or next steps.</p>
                </li>
                <li><span>02</span>
                    <h3>You get a clear quote</h3>
                    <p>We agree scope, timing and price before work begins.</p>
                </li>
                <li><span>03</span>
                    <h3>We build and launch</h3>
                    <p>You review the work before launch, then get 30 days of free fixes.</p>
                </li>
            </ol>
        </section>
        <section class="contact-faq faq" aria-labelledby="contact-faq-title">
            <h2 id="contact-faq-title">A few quick answers</h2>
            <details>
                <summary>Can we meet in person?</summary>
                <p>Yes. I’m based in Nairobi and can arrange a meeting across the city, or we can work over WhatsApp.
                </p>
            </details>
            <details>
                <summary>What should I include in my message?</summary>
                <p>Tell me what you need, who will use it and any deadline or budget you already have in mind.</p>
            </details>
            <details>
                <summary>How soon will I hear back?</summary>
                <p>I reply within one business day with questions or a quote.</p>
            </details>
        </section>
    </article>
</template>
<script setup>
import { ref } from "vue";
import { services } from "../content/services.js";
const EMAILURL = "https://emailsendr.taifa-devs.workers.dev";
const whatsappLink = "https://wa.me/254704210555?text=Hi%20TaifaDevs%2C%20I%27d%20like%20help%20with%3A%20";

const contactName = ref("");
const contactEmail = ref("");
const contactMessage = ref("");
const serviceInterest = ref("");
const contactStatus = ref("idle");
const founderImage = "/founder-shaka-senaji-taifa-devs.webp";
const websiteField = ref("");
const serviceMenuOpen = ref(false);

function selectService(value) {
    serviceInterest.value = value;
    serviceMenuOpen.value = false;
}

function handleServicePickerFocusout(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) serviceMenuOpen.value = false;
}


async function submitContact() {
    if (websiteField.value) {
        contactStatus.value = "success";
        return;
    }
    contactStatus.value = "sending";

    try {
        const payload = {
            name: contactName.value.trim(),
            email: contactEmail.value.trim(),
            message: [serviceInterest.value && `Service of interest: ${serviceInterest.value}`, contactMessage.value.trim()].filter(Boolean).join("\n\n"),
        };

        const res = await fetch(EMAILURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Form submit failed");

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "contact_form_submit" });
        contactStatus.value = "success";
        contactName.value = "";
        contactEmail.value = "";
        contactMessage.value = "";
        serviceInterest.value = "";

        setTimeout(() => {
            contactStatus.value = "idle";
        }, 4500);
    } catch (e) {
        contactStatus.value = "error";
    }
}
</script>
