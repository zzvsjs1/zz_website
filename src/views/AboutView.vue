<script setup lang="ts">
import Card from 'primevue/card';
import Tag from 'primevue/tag';
import Chip from 'primevue/chip';
import Divider from 'primevue/divider';

const skills = [
  'JavaScript', 'TypeScript', 'Vue 3', 'PrimeVue', 'Tailwind CSS', 'Node.js', 'REST APIs', 'SQL', 'Git'
];

const experiences = [
  {
    role: 'Frontend Developer',
    company: 'Your Company',
    period: '2023 — Present',
    bullets: [
      'Built responsive UI with Vue 3 + PrimeVue and Tailwind.',
      'Improved performance and accessibility of key pages.',
      'Collaborated with backend to integrate RESTful APIs.'
    ]
  },
  {
    role: 'Web Developer',
    company: 'Previous Company',
    period: '2021 — 2023',
    bullets: [
      'Developed reusable components and UI patterns.',
      'Optimized Lighthouse scores and Core Web Vitals.',
      'Mentored junior developers.'
    ]
  }
];

const education = [
  {
    school: 'Your University',
    degree: 'B.S. in Computer Science',
    year: '2017 — 2021'
  }
];
</script>

<template>
  <section class="space-y-10">
    <header class="text-center" data-aos="fade-up">
      <h1 class="text-3xl md:text-4xl font-bold tracking-tight">About Me</h1>
      <p class="mt-3 text-gray-600 max-w-2xl mx-auto">Brief professional summary. Replace this with 3–4 sentences that highlight your strengths, domains, and job goals.</p>
    </header>

    <div class="grid md:grid-cols-3 gap-6">
      <Card class="md:col-span-2" data-aos="fade-up" data-aos-delay="50">
        <template #title>Experience</template>
        <template #content>
          <div class="space-y-6">
            <div v-for="(exp, i) in experiences" :key="i" class="relative pl-6 group" :data-aos="'fade-up'" :data-aos-delay="String(100 + i * 100)">
              <div class="absolute left-0 top-1.5 size-2 rounded-full bg-sky-500 group-hover:scale-125 transition"></div>
              <div class="flex flex-wrap items-baseline gap-2">
                <h3 class="font-semibold">{{ exp.role }}</h3>
                <span class="text-gray-500">@ {{ exp.company }}</span>
                <Tag :value="exp.period" severity="secondary" rounded></Tag>
              </div>
              <ul class="list-disc ms-4 mt-2 text-gray-700 space-y-1">
                <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
              </ul>
            </div>
          </div>
        </template>
      </Card>

      <Card data-aos="fade-left" data-aos-delay="150">
        <template #title>Skills</template>
        <template #content>
          <div class="flex flex-wrap gap-2">
            <Chip v-for="(s, idx) in skills" :key="s" :label="s" class="bg-gray-100 hover:-translate-y-0.5 transition-transform" :data-aos="'zoom-in'" :data-aos-delay="String(200 + (idx % 6) * 50)" />
          </div>
          <Divider class="my-5" />
          <h3 class="font-semibold mb-2">Education</h3>
          <div class="space-y-3">
            <div v-for="(ed, i) in education" :key="i" class="p-3 rounded-lg border border-gray-200" :data-aos="'fade-up'" :data-aos-delay="String(250 + i * 100)">
              <div class="font-medium">{{ ed.school }}</div>
              <div class="text-gray-600">{{ ed.degree }}</div>
              <div class="text-gray-500 text-sm">{{ ed.year }}</div>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </section>
</template>

<style scoped>
</style>
