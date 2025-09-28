<script setup lang="ts">
import Card from 'primevue/card';
import Tag from 'primevue/tag';
import Button from 'primevue/button';
import { Icon } from '@iconify/vue';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

const projects: Project[] = [
  {
    title: 'Analytics Dashboard',
    description: 'Interactive dashboard built with Vue 3 + PrimeVue, featuring dynamic charts, filters, and responsive layouts.',
    tags: ['Vue 3', 'PrimeVue', 'Tailwind', 'Charts'],
    link: '#'
  },
  {
    title: 'Design System Components',
    description: 'Reusable, accessible component library aligned with PrimeUIX theming and design tokens.',
    tags: ['PrimeUIX', 'Accessibility', 'Storybook'],
    link: '#'
  },
  {
    title: 'Project Portfolio',
    description: 'Responsive SPA showcasing projects with lazy-loading images and route transitions.',
    tags: ['Vite', 'Routing', 'Performance'],
    link: '#'
  }
];

function openLink(url?: string) {
  if (url && url !== '#') window.open(url, '_blank');
}
</script>

<template>
  <section class="space-y-8">
    <header class="text-center" data-aos="fade-up">
      <h1 class="text-3xl md:text-4xl font-bold tracking-tight">Projects</h1>
      <p class="mt-3 text-gray-600 max-w-2xl mx-auto">A selection of recent work. Replace links and descriptions with your own projects, repos, and case studies.</p>
    </header>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card v-for="(p, idx) in projects" :key="p.title" class="group hover:shadow-xl transition-transform hover:-translate-y-1" :data-aos="'fade-up'" :data-aos-delay="String(idx * 100)">
        <template #title>
          <div class="flex items-start justify-between gap-3">
            <span>{{ p.title }}</span>
            <Icon icon="mdi:folder-star" class="text-sky-500" width="22" height="22" />
          </div>
        </template>
        <template #content>
          <p class="text-gray-700">{{ p.description }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <Tag v-for="t in p.tags" :key="t" :value="t" rounded></Tag>
          </div>
          <div class="mt-5">
            <Button label="View" iconPos="left" @click="openLink(p.link)">
              <template #icon>
                <Icon icon="mdi:open-in-new" width="18" height="18" />
              </template>
            </Button>
          </div>
        </template>
      </Card>
    </div>
  </section>
</template>

<style scoped>
</style>
