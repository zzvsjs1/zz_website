<script setup lang="ts">
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Button from 'primevue/button';
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

const name = ref('');
const email = ref('');
const message = ref('');
const touched = ref(false);

const validEmail = computed(() => /.+@.+\..+/.test(email.value));
const isValid = computed(() => name.value.trim() && validEmail.value && message.value.trim().length >= 10);

function submit() {
  touched.value = true;
  if (!isValid.value) return;
  // You can replace this with an API call or email service
  toast.add({ severity: 'success', summary: 'Message sent', detail: 'Thanks! I will get back to you shortly.', life: 3000 });
  name.value = '';
  email.value = '';
  message.value = '';
  touched.value = false;
}
</script>

<template>
  <section class="max-w-3xl mx-auto">
    <header class="text-center mb-8" data-aos="fade-up">
      <h1 class="text-3xl md:text-4xl font-bold tracking-tight">Contact</h1>
      <p class="mt-3 text-gray-600">Looking for frontend roles. Feel free to reach out about opportunities or collaborations.</p>
    </header>

    <Card class="hover:shadow-lg transition" data-aos="zoom-in" data-aos-delay="100">
      <template #content>
        <form class="space-y-5" @submit.prevent="submit">
          <div data-aos="fade-up" data-aos-delay="150">
            <label class="block text-sm font-medium mb-1">Full Name</label>
            <InputText v-model="name" placeholder="Your full name" class="w-full" :invalid="touched && !name" />
            <p v-if="touched && !name" class="text-sm text-red-500 mt-1">Name is required.</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <label class="block text-sm font-medium mb-1">Email</label>
            <InputText v-model="email" placeholder="you@example.com" class="w-full" :invalid="touched && !validEmail" />
            <p v-if="touched && !validEmail" class="text-sm text-red-500 mt-1">Enter a valid email.</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="250">
            <label class="block text-sm font-medium mb-1">Message</label>
            <Textarea v-model="message" rows="5" autoResize placeholder="Tell me about the role or project..." class="w-full" :invalid="touched && message.trim().length < 10" />
            <p v-if="touched && message.trim().length < 10" class="text-sm text-red-500 mt-1">Please enter at least 10 characters.</p>
          </div>
          <div class="pt-2" data-aos="fade-up" data-aos-delay="300">
            <Button type="submit" size="large" label="Send Message" class="btn-gradient !border-0" />
          </div>
        </form>
      </template>
    </Card>

    <div class="mt-8 text-sm text-gray-600 text-center" data-aos="fade-up" data-aos-delay="200">
      <p>Other info to include for job-seeking:</p>
      <ul class="list-disc inline-block text-left ms-4">
        <li>Title and headline (e.g., Frontend Developer)</li>
        <li>Short professional summary (3–4 sentences)</li>
        <li>Key skills and tools (Vue, TypeScript, PrimeVue, Tailwind)</li>
        <li>Experience entries with impact and metrics</li>
        <li>Education and certifications</li>
        <li>Links: GitHub, LinkedIn, portfolio, resume PDF</li>
        <li>Contact details and preferred location</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
</style>
