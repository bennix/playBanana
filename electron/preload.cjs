const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('zenmux', {
  configured: () => ipcRenderer.invoke('configured'),
  invite: () => ipcRenderer.invoke('invite'),
  save: key => ipcRenderer.invoke('save', key),
  createImage: (prompt, images) => ipcRenderer.invoke('createImage', prompt, images),
  copyImage: url => ipcRenderer.invoke('copyImage', url),
  saveImage: url => ipcRenderer.invoke('saveImage', url),
  generate: image => ipcRenderer.invoke('generate', image)
});
