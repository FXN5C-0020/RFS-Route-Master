const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rfsDesktop', Object.freeze({
  saveFile: (payload) => ipcRenderer.invoke('rfs:save-file', payload)
}));
