<!-- src/components/NavBar.vue -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Button from 'primevue/button';
import Menu from 'primevue/menu';
import { Icon } from '@iconify/vue';

interface NavItem { label: string; icon: string; id: string }

const items = computed<NavItem[]>(() => [
  { label: 'Home', icon: 'mdi:home', id: 'home' },
  { label: 'About', icon: 'mdi:account-badge', id: 'about' },
  { label: 'Projects', icon: 'mdi:folder-star', id: 'projects' },
  { label: 'Contact', icon: 'mdi:email-send', id: 'contact' },
]);

const activeId = ref<string>('home');
const mobileMenu = ref<any>(null);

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

const mobileItems = computed(() =>
  items.value.map(item => ({
    label: item.label,
    icon: item.icon,
    command: () => {
      scrollToId(item.id);
      mobileMenu.value?.hide();
    },
  }))
);

function toggleMobileMenu(event: Event) {
  mobileMenu.value?.toggle(event);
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
    class="site-nav sticky top-0 z-50 backdrop-blur bg-white/75 border-b border-line shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Brand -->
        <div class="flex items-center gap-2 select-none cursor-pointer" @click="scrollToId('home')">
          <span
            class="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ec576b] via-[#4ec5c1] to-[#e5e338] text-ink shadow-lg"
          >
            <Icon icon="mdi:briefcase-outline" width="20" height="20" />
          </span>
          <span class="font-semibold text-lg text-ink font-display">Your Name</span>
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
            class="nav-link"
            :class="{ 'nav-link-active': activeId === item.id }"
            @click="scrollToId(item.id)"
          />
        </nav>

        <!-- Mobile menu -->
        <div class="md:hidden flex items-center">
          <Button text rounded aria-label="Open navigation" @click="toggleMobileMenu">
            <Icon icon="mdi:menu" width="20" height="20" />
          </Button>
          <Menu ref="mobileMenu" :model="mobileItems" popup class="border-0 shadow-lg">
            <template #item="{ item, props }">
              <a v-bind="props.action" class="flex items-center gap-2 text-ink" @click.prevent="(item as any).command?.()">
                <Icon :icon="(item as any).icon" width="18" height="18" />
                {{ (item as any).label }}
              </a>
            </template>
          </Menu>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-link {
  color: var(--ink) !important;
  border-color: transparent !important;
  font-weight: 500;
  letter-spacing: 0.01em;
}
.nav-link:hover {
  background: rgba(236, 87, 107, 0.12);
}
.nav-link-active {
  background: rgba(78, 197, 193, 0.2);
  color: var(--ink) !important;
}
</style>
