import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('appInfo', {
  name: 'VA Page Flow Notes',
  version: '1.0.0'
});

declare global {
  interface Window {
    appInfo: {
      name: string;
      version: string;
    };
  }
}
