<template>
  <v-navigation-drawer
    location="right"
    width="300"
    temporary
    v-model="customizer.ThemeCustomizer_drawer"
  >
    <div class="header" :style="{ backgroundColor: primaryColor }">
      <h4 class="">Theme Customizer</h4>
      <v-btn
        variant="text"
        icon
        size="small"
        class="close-btn"
        @click="customizer.ThemeCustomizer_drawer = false"
        aria-label="Close drawer"
      >
        <v-icon>
          <CloseOutlined />
        </v-icon>
      </v-btn>
    </div>
    <v-divider></v-divider>
    <div class="pa-5">
      <h6 class="text-h6">Primary Color</h6>
      <div class="d-flex flex-wrap space-x-3 mt-3">
        <div 
          v-for="color in primaryColors" 
          :key="color"
          class="color-box"
          :style="{ backgroundColor: color }"
          @click="primaryColor = color"
          :class="{ 'selected': primaryColor === color }"
        ></div>
      </div>
    </div>
    <v-divider></v-divider>
    <div class="pa-5">
      <h6 class="text-h6">Theme Mode</h6>
      <div class="d-flex flex-wrap gap-3 mt-3">
        <div
          class="theme-box"
          :class="{ 'selected': !isDarkTheme }"
          @click="setLightTheme"
          :style="{ cursor: 'pointer', padding: '10px', border: !isDarkTheme ? '2px solid #000' : '1px solid #ccc', borderRadius: '4px', userSelect: 'none' }"
        >
          Light Mode
        </div>
        <div
          class="theme-box"
          :class="{ 'selected': isDarkTheme }"
          @click="setDarkTheme"
          :style="{ cursor: 'pointer', padding: '10px', border: isDarkTheme ? '2px solid #000' : '1px solid #ccc', borderRadius: '4px', userSelect: 'none' }"
        >
          Dark Mode
        </div>
      </div>
    </div>
    <v-divider></v-divider>
    <div class="pa-5">
      <h6 class="text-h6">Font Family</h6>
      <div class="d-flex flex-wrap gap-3 mt-3">
        <div
          v-for="font in fonts"
          :key="font.value"
          class="font-box"
          :class="{ 'selected': fontTheme === font.value }"
          @click="fontTheme = font.value"
          :style="{ fontFamily: font.cssFamily, cursor: 'pointer', padding: '10px', border: fontTheme === font.value ? '2px solid #000' : '1px solid #ccc', borderRadius: '4px', userSelect: 'none' }"
        >
          {{ font.label }}
        </div>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useCustomizerStore } from '@/stores/customizer';
import { CloseOutlined } from '@ant-design/icons-vue';

const customizer = useCustomizerStore();


const isDarkTheme = computed(() => customizer.actTheme === 'DarkTheme');


function setLightTheme() {
  customizer.SET_THEME('DefaultTheme');
}

function setDarkTheme() {
  customizer.SET_THEME('DarkTheme');
}

const primaryColors = [
  '#5D87FF', // blue
  '#49BEFF', // light blue
  '#13DEB9', // teal
  '#FFAE1F', // orange
  '#FA896B',  // coral
  '#FF5D5D',  // red
  '#f27013',  // dark orange
  '#CA9263',  // pink
  '#068e44',  // green
  '#F8FFE5',  // 
  '#E6E6E6',  // gray
  '#FAEAE1',  // dark cyan
  '#F3E5F5',  // light purple
  '#E83C75',  // light brown
];

const secondaryColors = [
  '#ECF2FF', // very light blue
  '#E8F7FF', // very light cyan
  '#E6FFFA', // very light teal
  '#FFF8E6', // very light orange
  '#FFEFEB'  // very light coral
];

const primaryColor = computed({
  get: () => customizer.primaryColor,
  set: (val: string) => customizer.SET_PRIMARY_COLOR(val)
});

const secondaryColor = computed({
  get: () => customizer.secondaryColor,
  set: (val: string) => customizer.SET_SECONDARY_COLOR(val)
});

const fonts = [
  { label: 'Inter', value: 'Inter', cssFamily: "'Inter', sans-serif" },
  { label: 'Roboto', value: 'Roboto', cssFamily: "'Roboto', sans-serif" },
  { label: 'Poppins', value: 'Poppins', cssFamily: "'Poppins', sans-serif" },
  { label: 'Public Sans', value: 'Public sans', cssFamily: "'Public sans', sans-serif" }
];


const fontTheme = computed({
  get: () => customizer.fontTheme,
  set: (val: string) => customizer.SET_FONT(val)
});
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  padding: 20px;
  z-index: 100;
  color: white;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 8px;
  color: white;
}

.color-box {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.2s;
  border: 2px solid transparent;
  margin: 5px;
}

.color-box:hover {
  transform: scale(1.1);
}

.color-box.selected {
  border-color: #000;
  transform: scale(1.1);
  box-shadow: 0 0 0 2px white;
}

.font-box {
  min-width: 80px;
  text-align: center;
  font-weight: 600;
  user-select: none;
  margin: 6px;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ccc;
  transition: all 0.2s ease-in-out;
}

.font-box.selected {
  border-color: #000;
  box-shadow: 0 0 0 2px white;
  cursor: pointer;
}

.theme-box {
  padding: 10px;
  border-radius: 4px;
  margin: 6px;
  border: 1px solid #ccc;
  transition: all 0.2s ease-in-out;
}

.theme-box.selected {
  border-color: #000;
  box-shadow: 0 0 0 2px white;
  cursor: pointer;
}
</style>
