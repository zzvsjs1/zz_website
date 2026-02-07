<script setup lang="ts">
import Button from 'primevue/button';
import Card from 'primevue/card';
import { Icon } from '@iconify/vue';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const nav = document.querySelector<HTMLElement>('.site-nav');
  const navOffset = nav?.offsetHeight ?? 0;
  const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: targetTop, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
}
</script>

<template>
  <section class="relative overflow-hidden rounded-3xl bg-animated-gradient p-8 md:p-14 text-ink">
    <div class="relative z-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <p class="uppercase tracking-widest text-muted text-sm">Open to Opportunities</p>
        <h1 class="mt-2 text-4xl md:text-5xl font-semibold leading-tight">
          Hi, I'm <span class="whitespace-nowrap">Your Name</span> —
          <span class="block">Frontend Developer</span>
        </h1>
        <p class="mt-4 text-muted max-w-xl">
          I build delightful, accessible web apps with Vue 3, PrimeVue, and modern tooling. I'm seeking roles where I can ship quality UI and collaborate across teams.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <Button size="large" class="btn-outline" @click="scrollToId('projects')">
            <Icon icon="mdi:rocket-launch" class="me-2" width="20" height="20" /> View Projects
          </Button>
          <Button size="large" class="btn-gradient" @click="scrollToId('contact')">
            <Icon icon="mdi:email-send" class="me-2" width="20" height="20" /> Contact Me
          </Button>
        </div>
      </div>
      <div>
        <Card class="card-hover" data-aos="zoom-in" data-aos-delay="100">
          <template #title>Quick Profile</template>
          <template #content>
            <ul class="space-y-2 text-muted">
              <li><b>Location:</b> Your City, Country</li>
              <li><b>Experience:</b> 3+ years</li>
              <li><b>Specialties:</b> Vue 3, PrimeVue, Tailwind, UX</li>
              <li><b>Looking for:</b> Frontend Engineer roles</li>
            </ul>
          </template>
        </Card>
      </div>
    </div>

    <div class="pointer-events-none absolute -right-10 -top-10 size-40 md:size-64 rounded-full bg-[#ec576b]/30 blur-2xl float-slow"></div>
    <div class="pointer-events-none absolute -left-12 -bottom-14 size-52 md:size-80 rounded-full bg-[#4ec5c1]/30 blur-3xl float-slow" style="animation-delay:1.5s"></div>
  </section>

  <section class="mt-10 grid md:grid-cols-3 gap-6">
    <Card class="card-hover" data-aos="fade-up" data-aos-delay="0">
      <template #title>What I Do</template>
      <template #content>
        Build component-driven UIs, design systems integration, and performance-focused frontends.
      </template>
    </Card>
    <Card class="card-hover" data-aos="fade-up" data-aos-delay="100">
      <template #title>Core Skills</template>
      <template #content>
        Vue 3, TypeScript, PrimeVue, Tailwind CSS, Accessibility, Testing.
      </template>
    </Card>
    <Card class="card-hover" data-aos="fade-up" data-aos-delay="200">
      <template #title>Highlights</template>
      <template #content>
        Shipped dashboards used by 10k+ users; improved LCP by 35%; led component library rollout.
      </template>
    </Card>
  </section>
</template>
