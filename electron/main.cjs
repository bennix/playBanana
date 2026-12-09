const { app, BrowserWindow, ipcMain, safeStorage, shell, clipboard, nativeImage, dialog } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const page = path.join(__dirname, '../dist/index.html');
const baseURL = 'https://zenmux.ai/api/v1';
const model = 'google/gemini-nano-banana-3';
const keyFile = () => path.join(app.getPath('userData'), 'zenmux.key');

function handle(channel, action) {
  ipcMain.handle(channel, (event, ...args) => {
    if (event.senderFrame.url !== pathToFileURL(page).href || event.senderFrame !== event.sender.mainFrame)
      throw new Error('Invalid window');
    return action(...args);
  });
}

handle('configured', () => fs.existsSync(keyFile()));
handle('invite', () => shell.openExternal('https://zenmux.ai/invite/GBQMC5'));
handle('save', key => {
  if (!key.trim()) throw new Error('请输入 API Key');
  if (!safeStorage.isEncryptionAvailable()) throw new Error('系统钥匙串不可用');
  fs.writeFileSync(keyFile() + '.tmp', safeStorage.encryptString(key.trim()), { mode: 0o600 });
  fs.renameSync(keyFile() + '.tmp', keyFile());
});
handle('generate', image => generateImage('Return one pixel-aligned grayscale depth map of this image. Near surfaces are white and distant surfaces black. Preserve framing, aspect ratio and object boundaries. No labels or legend.', [image]));
handle('createImage', generateImage);
handle('copyImage', url => clipboard.writeImage(nativeImage.createFromDataURL(url)));
handle('saveImage', async url => {
  const { filePath } = await dialog.showSaveDialog({ defaultPath: 'PlayBanana.png', filters: [{ name: 'PNG', extensions: ['png'] }] });
  if (filePath) await fs.promises.writeFile(filePath, nativeImage.createFromDataURL(url).toPNG());
});
async function generateImage(prompt, images) {
  const key = safeStorage.decryptString(fs.readFileSync(keyFile()));
  const headers = { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };
  const post = (url, body) => fetch(url, { method: 'POST', headers, body: JSON.stringify(body), signal: AbortSignal.timeout(240000) });
  let response = await post(baseURL + '/chat/completions', { model, modalities: ['text', 'image'],
    messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, ...images.map(url => ({ type: 'image_url', image_url: { url } }))] }] });
  let data = await response.json();
  let result = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
  // ZenMux also exposes Gemini image models through its native Vertex protocol.
  if ([400, 404, 405, 422].includes(response.status)) {
    response = await post('https://zenmux.ai/api/vertex-ai/v1/publishers/' + model.replace('/', '/models/') + ':generateContent', {
      contents: [{ role: 'user', parts: [{ text: prompt }, ...images.map(url => ({ inlineData: { mimeType: url.slice(5,url.indexOf(';')), data: url.split(',')[1] } }))] }],
      generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
    });
    data = await response.json();
    const part = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;
    if (part) result = 'data:' + part.mimeType + ';base64,' + part.data;
  }
  if (!response.ok) throw new Error('ZenMux ' + response.status + ' · ' + (data.error?.message || response.statusText));
  if (!/^data:image\/(png|jpeg|webp);base64,[\w+/=]+$/.test(result)) throw new Error('ZenMux did not return an image');
  return result;
}

function openWindow() {
  const win = new BrowserWindow({ width: 1280, height: 840, webPreferences: { preload: path.join(__dirname, 'preload.cjs'), sandbox: true, contextIsolation: true } });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.loadFile(page);
}
app.whenReady().then(openWindow);
app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) openWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
