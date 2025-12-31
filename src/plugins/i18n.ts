import { createI18n } from 'vue-i18n';

const messages = {
  en: {
    welcome: 'Welcome',
    // Add other translations here
  },
  // Add other languages here
};

const i18n = createI18n({
  locale: 'en',
  fallbackLocale: 'en',
  messages,
});

export default i18n;
