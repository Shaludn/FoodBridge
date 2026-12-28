import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shalu.foodbridge',
  appName: 'FoodBridge',
  server: { androidScheme: 'http' },
  webDir: 'build'
};

export default config;
