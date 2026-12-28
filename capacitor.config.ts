import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.github.sainisun.shutohorizon',
  appName: 'Shuto Horizon',
  webDir: 'dist',
  backgroundColor: '#060910',
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
