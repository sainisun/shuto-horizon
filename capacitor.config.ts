import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.github.sainisun.shutohorizon.game',
  appName: 'Shuto Horizon',
  webDir: 'dist',
  backgroundColor: '#060910',
  server: {
    url: 'https://sainisun.github.io/shuto-horizon/',
    cleartext: false,
    androidScheme: 'https',
    errorPath: 'offline.html',
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
