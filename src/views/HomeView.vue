<script setup lang="ts">
import Button from 'primevue/button';
import Card from 'primevue/card';
import { Icon } from '@iconify/vue';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>

<template>
  <section class="relative overflow-hidden rounded-3xl bg-animated-gradient text-white p-8 md:p-14 shadow-lg">
    <div class="relative z-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <p class="uppercase tracking-widest text-white/80 text-sm">Open to Opportunities</p>
        <h1 class="mt-2 text-4xl md:text-5xl font-extrabold leading-tight">
          Hi, I'm <span class="whitespace-nowrap">Your Name</span> —
          <span class="block">Frontend Developer</span>
        </h1>
        <p class="mt-4 text-white/90 max-w-xl">
          I build delightful, accessible web apps with Vue 3, PrimeVue, and modern tooling. I'm seeking roles where I can ship quality UI and collaborate across teams.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <Button size="large" severity="contrast" class="!text-gray-900 !bg-white !border-white hover:!brightness-95" @click="scrollToId('projects')">
            <Icon icon="mdi:rocket-launch" class="me-2" width="20" height="20" /> View Projects
          </Button>
          <Button size="large" class="btn-gradient !border-0" @click="scrollToId('contact')">
            <Icon icon="mdi:email-send" class="me-2" width="20" height="20" /> Contact Me
          </Button>
        </div>
      </div>
      <div>
        <Card class="backdrop-blur bg-white/10 border-white/20" data-aos="zoom-in" data-aos-delay="100">
          <template #title>Quick Profile</template>
          <template #content>
            <ul class="space-y-2 text-white/90">
              <li><b>Location:</b> Your City, Country</li>
              <li><b>Experience:</b> 3+ years</li>
              <li><b>Specialties:</b> Vue 3, PrimeVue, Tailwind, UX</li>
              <li><b>Looking for:</b> Frontend Engineer roles</li>
            </ul>
          </template>
        </Card>
      </div>
    </div>

    <div class="pointer-events-none absolute -right-10 -top-10 size-40 md:size-64 rounded-full bg-white/20 blur-2xl float-slow"></div>
    <div class="pointer-events-none absolute -left-12 -bottom-14 size-52 md:size-80 rounded-full bg-sky-200/30 blur-3xl float-slow" style="animation-delay:1.5s"></div>
  </section>

  <section class="mt-10 grid md:grid-cols-3 gap-6">
    <Card class="hover:shadow-xl transition-transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="0">
      <template #title>What I Do</template>
      <template #content>
        Build component-driven UIs, design systems integration, and performance-focused frontends.
      </template>
    </Card>
    <Card class="hover:shadow-xl transition-transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="100">
      <template #title>Core Skills</template>
      <template #content>
        Vue 3, TypeScript, PrimeVue, Tailwind CSS, Accessibility, Testing.
      </template>
    </Card>
    <Card class="hover:shadow-xl transition-transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
      <template #title>Highlights</template>
      <template #content>
        Shipped dashboards used by 10k+ users; improved LCP by 35%; led component library rollout.
      </template>
    </Card>
  </section>
</template>
