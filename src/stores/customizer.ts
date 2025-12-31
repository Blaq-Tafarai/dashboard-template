import { defineStore } from 'pinia';
import config from '@/config';

const THEME_STORAGE_KEY = 'selectedTheme';
const PRIMARY_COLOR_STORAGE_KEY = 'primaryColor';

export const useCustomizerStore = defineStore({
  id: 'customizer',
  state: () => {
    // On initialization, try to get theme and primary color from localStorage
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const savedPrimaryColor = localStorage.getItem(PRIMARY_COLOR_STORAGE_KEY);
    return {
      Sidebar_drawer: config.Sidebar_drawer,
      mini_sidebar: config.mini_sidebar,
      actTheme: savedTheme ? savedTheme : config.actTheme,
      fontTheme: config.fontTheme,
      primaryColor: savedPrimaryColor ? savedPrimaryColor : '#1677ff',
      secondaryColor: '#8c8c8c',
      ThemeCustomizer_drawer: false
    };
  },

  getters: {},
  actions: {
    SET_SIDEBAR_DRAWER() {
      this.Sidebar_drawer = !this.Sidebar_drawer;
    },
    SET_MINI_SIDEBAR(payload: boolean) {
      this.mini_sidebar = payload;
    },
    SET_THEME(payload: string) {
      this.actTheme = payload;
      localStorage.setItem(THEME_STORAGE_KEY, payload);
    },
    SET_FONT(payload: string) {
      this.fontTheme = payload;
    },
    SET_PRIMARY_COLOR(payload: string) {
      this.primaryColor = payload;
      localStorage.setItem(PRIMARY_COLOR_STORAGE_KEY, payload);
    },
    SET_SECONDARY_COLOR(payload: string) {
      this.secondaryColor = payload;
    },
    TOGGLE_THEME_CUSTOMIZER() {
      this.ThemeCustomizer_drawer = !this.ThemeCustomizer_drawer;
    }
  }
});
