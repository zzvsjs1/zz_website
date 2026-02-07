<script setup lang="ts">
import Toast from 'primevue/toast';
import NavBar from './components/NavBar.vue';
import HomeView from './views/HomeView.vue';
import AboutView from './views/AboutView.vue';
import ProjectsView from './views/ProjectsView.vue';
import ContactView from './views/ContactView.vue';
import { onMounted } from 'vue';
import AOS from 'aos';

onMounted(() => {
  AOS.init({
    duration: 900,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    once: true,
    offset: 40,
    disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    anchorPlacement: 'top-center',
  });
});
</script>

<template>
  <div class="relative min-h-screen">
    <div class="site-background" aria-hidden="true"></div>
    <NavBar />
    <main class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="home" class="page-section snap-section py-10 md:py-14" data-aos="fade-up">
        <HomeView />
      </section>
      <section id="about" class="page-section snap-section py-10 md:py-14" data-aos="fade-up" data-aos-delay="100">
        <AboutView />
      </section>
      <section id="projects" class="page-section snap-section py-10 md:py-14" data-aos="fade-up" data-aos-delay="150">
        <ProjectsView />
      </section>
      <section id="contact" class="page-section snap-section py-10 md:py-14" data-aos="fade-up" data-aos-delay="200">
        <ContactView />
      </section>
    </main>
    <Toast />
  </div>
</template>

<style scoped>
</style>
