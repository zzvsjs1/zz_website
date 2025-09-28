<!-- src/components/NavBar.vue -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Button from 'primevue/button';
import Menubar from 'primevue/menubar';
import { Icon } from '@iconify/vue';

interface NavItem { label: string; icon: string; id: string }

const items = computed<NavItem[]>(() => [
  { label: 'Home', icon: 'mdi:home', id: 'home' },
  { label: 'About', icon: 'mdi:account-badge', id: 'about' },
  { label: 'Projects', icon: 'mdi:folder-star', id: 'projects' },
  { label: 'Contact', icon: 'mdi:email-send', id: 'contact' },
]);

const activeId = ref<string>('home');

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  }
}

let observer: IntersectionObserver | null = null;

onMounted(() => {
  const sections = items.value.map(i => document.getElementById(i.id)).filter(Boolean) as Element[];
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activeId.value = entry.target.id;
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });
  sections.forEach(sec => observer!.observe(sec));
});

onBeforeUnmount(() => {
  if (observer) observer.disconnect();
});
</script>

<template>
  <div
    class="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/50 shadow-sm"
  >
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Brand -->
        <div class="flex items-center gap-2 select-none cursor-pointer" @click="scrollToId('home')">
          <span
            class="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-amber-500 to-pink-500 text-white shadow-lg"
          >
            <Icon icon="mdi:briefcase-outline" width="20" height="20" />
          </span>
          <span class="font-semibold text-lg">Your Name</span>
        </div>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-2">
          <Button
            v-for="item in items"
            :key="item.id"
            text
            rounded
            size="small"
            :label="item.label"
            :severity="activeId === item.id ? 'primary' : undefined"
            @click="scrollToId(item.id)"
          />
        </nav>

        <!-- Mobile menu -->
        <div class="md:hidden">
          <Menubar :model="items.map(i => ({ label: i.label, icon: i.icon, command: () => scrollToId(i.id) }))" class="border-0 bg-transparent">
            <template #itemicon="{ item }">
              <Icon :icon="(item as any).icon" width="18" height="18" />
            </template>
            <template #item="{ item, props }">
              <a v-bind="props.action" class="flex items-center gap-2" @click.prevent="(item as any).command?.()">
                <Icon :icon="(item as any).icon" width="18" height="18" />
                {{ (item as any).label }}
              </a>
            </template>
          </Menubar>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
