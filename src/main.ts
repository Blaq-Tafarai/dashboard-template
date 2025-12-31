import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router';
import { watch } from 'vue';
import { useCustomizerStore } from '@/stores/customizer';
import vuetify from './plugins/vuetify';
import '@/scss/style.scss';
import { PerfectScrollbarPlugin } from 'vue3-perfect-scrollbar';
import VueTablerIcons from 'vue-tabler-icons';
import VueApexCharts from 'vue3-apexcharts';
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import { QuillEditor } from "@vueup/vue-quill";
import "@vueup/vue-quill/dist/vue-quill.snow.css";

// google-fonts
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/500.css';
import '@fontsource/public-sans/600.css';
import '@fontsource/public-sans/700.css';

import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/700.css';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';

//Mock Api data
import { fakeBackend } from '@/utils/helpers/fake-backend';

//i18
import { createI18n } from 'vue-i18n';
import messages from '@/utils/locales/messages';

const i18n = createI18n({
  locale: 'en',
  messages: messages,
  silentTranslationWarn: true,
  silentFallbackWarn: true
});

const app = createApp(App);

fakeBackend();
app.use(router);
app.use(PerfectScrollbarPlugin);
app.use(createPinia());

const customizer = useCustomizerStore();

app.use(VueTablerIcons);
app.use(Antd);
app.use(i18n);
app.use(VueApexCharts);
app.use(vuetify);
app.component('QuillEditor', QuillEditor);

watch(
  () => customizer.actTheme,
  (newTheme) => {
    vuetify.theme.global.name.value = newTheme;
  },
  { immediate: true }
);

watch(
  () => customizer.primaryColor,
  (newColor) => {
    const themeName = customizer.actTheme;
    if (vuetify.theme.themes.value[themeName]) {
      vuetify.theme.themes.value[themeName].colors.primary = newColor;
    }
  },
  { immediate: true }
);

watch(
  () => customizer.secondaryColor,
  (newColor) => {
    const themeName = customizer.actTheme;
    if (vuetify.theme.themes.value[themeName]) {
      vuetify.theme.themes.value[themeName].colors.secondary = newColor;
    }
  },
  { immediate: true }
);

// Watch fontTheme and update body class accordingly
watch(
  () => customizer.fontTheme,
  (newFont) => {
    const fontClasses = ['Roboto', 'Poppins', 'Inter', 'Public'];
    fontClasses.forEach(fc => document.body.classList.remove(fc));
    switch (newFont) {
      case 'Roboto':
        document.body.classList.add('Roboto');
        break;
      case 'Poppins':
        document.body.classList.add('Poppins');
        break;
      case 'Inter':
        document.body.classList.add('Inter');
        break;
      case 'Public sans':
      default:
        document.body.classList.add('Public');
        break;
    }
  },
  { immediate: true }
);

app.mount('#app');
