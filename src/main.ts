import PrimeVue from 'primevue/config';
import { createApp } from 'vue'
import App from './App.vue'
import Aura from '@primeuix/themes/aura';
import ToastService from 'primevue/toastservice';
import 'aos/dist/aos.css';

const app = createApp(App)

app.use(PrimeVue, {
  ripple: true,
  theme: {
    preset: Aura
  }
});
app.use(ToastService);

app.mount('#app')
