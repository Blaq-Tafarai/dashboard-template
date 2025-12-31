import type { ThemeTypes } from '@/types/themeTypes/ThemeType';

const DarkTheme: ThemeTypes = {
  name: 'DarkTheme',
  dark: true,
  variables: {
    'border-color': '#424242',
    'carousel-control-size': 10,
    gradient: 'linear-gradient(250.38deg, #1e1e1e 2.39%, #424242 34.42%, #616161 60.95%, #757575 84.83%, #9e9e9e 104.37%)',
    gradient2: 'linear-gradient(to right, rgb(66, 66, 66), rgb(97, 97, 97))',
    'card-shadow': '0px 1px 4px rgba(255, 255, 255, 0.08)'
  },
  colors: {
    primary: '#90caf9',
    secondary: '#b0bec5',
    info: '#81d4fa',
    success: '#66bb6a',
    accent: '#FFAB91',
    warning: '#ffb74d',
    error: '#ef5350',
    lightprimary: '#bbdefb',
    lightsecondary: '#cfd8dc',
    lightsuccess: '#dcedc8',
    lighterror: '#ffcdd2',
    lightwarning: '#fff9c4',
    darkText: '#ffffff',
    lightText: '#b0bec5',
    darkprimary: '#42a5f5',
    darksecondary: '#90a4ae',
    borderLight: '#616161',
    inputBorder: '#757575',
    containerBg: '#303030',
    surface: '#424242',
    background: '#424242',
    'on-surface-variant': '#616161',
    facebook: '#4267b2',
    twitter: '#1da1f2',
    linkedin: '#0e76a8',
    gray100: '#424242',
    primary200: '#e3f2fd',
    secondary200: '#b0bec5'
  }
};

export { DarkTheme };
