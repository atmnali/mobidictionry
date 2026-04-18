import { contextBridge, shell } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  openExternal: (url) => {
    if (typeof url === 'string') {
      shell.openExternal(url);
    }
  },
});
