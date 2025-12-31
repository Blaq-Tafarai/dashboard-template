<template>
  <v-locale-provider>
    <v-app>
      <RouterView />
      <ThemeCustomizer />
    </v-app>
  </v-locale-provider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import ThemeCustomizer from '@/components/ThemeCustomizer.vue';
</script>
