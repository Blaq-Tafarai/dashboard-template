export type ConfigProps = {
  Sidebar_drawer: boolean;
  mini_sidebar: boolean;
  actTheme: string;
  fontTheme: string;
  primaryColor: string;
  secondaryColor: string;
};

const config: ConfigProps = {
  Sidebar_drawer: true,
  mini_sidebar: false,
  actTheme: 'DefaultTheme',
  fontTheme: 'Public sans',
  primaryColor: '#1677ff',
  secondaryColor: '#8c8c8c'
};

export default config;
