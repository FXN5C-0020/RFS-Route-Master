const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const { fileURLToPath } = require('node:url');

const MAX_EXPORT_BYTES = 100 * 1024 * 1024;
const EXPORT_FILTERS = {
  png: { name: 'PNG 图片', extensions: ['png'] },
  kml: { name: 'KML 航迹', extensions: ['kml'] },
  json: { name: 'JSON 工程文件', extensions: ['json'] },
  txt: { name: 'TXT 放行单', extensions: ['txt'] }
};

ipcMain.handle('rfs:save-file', async (event, payload) => {
  const senderFrame = event.senderFrame;
  if (!senderFrame || senderFrame.parent || !senderFrame.url) throw new Error('File export is only available to the local application window');
  let senderPath;
  try {
    const senderUrl = new URL(senderFrame.url);
    if (senderUrl.protocol !== 'file:') throw new Error('Unexpected protocol');
    senderUrl.search = '';
    senderUrl.hash = '';
    senderPath = path.resolve(fileURLToPath(senderUrl));
  } catch {
    throw new Error('File export is only available to the local application window');
  }
  const expectedPagePath = path.resolve(__dirname, '..', 'www', 'index.html');
  const pathsMatch = process.platform === 'win32'
    ? senderPath.toLowerCase() === expectedPagePath.toLowerCase()
    : senderPath === expectedPagePath;
  if (!pathsMatch) throw new Error('File export is only available to the local application window');
  if (!payload || typeof payload !== 'object') throw new Error('Invalid export request');
  if (typeof payload.base64 !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(payload.base64)) {
    throw new Error('Invalid file data');
  }
  if (payload.base64.length > Math.ceil(MAX_EXPORT_BYTES / 3) * 4) throw new Error('File exceeds the 100 MB export limit');

  const buffer = Buffer.from(payload.base64, 'base64');
  if (!buffer.length || buffer.length > MAX_EXPORT_BYTES) throw new Error('File is empty or exceeds the 100 MB export limit');

  const requestedName = typeof payload.fileName === 'string' ? payload.fileName : 'RFS-Route-Master-export.bin';
  const safeName = path.basename(requestedName).replace(/[<>:"/\\|?*\x00-\x1F]/g, '_').slice(0, 180) || 'RFS-Route-Master-export.bin';
  const extension = path.extname(safeName).slice(1).toLowerCase();
  const filter = EXPORT_FILTERS[extension];
  const parent = BrowserWindow.fromWebContents(event.sender);
  const options = {
    title: '导出文件 - 选择保存位置',
    defaultPath: safeName,
    ...(filter ? { filters: [filter] } : {})
  };
  const result = parent ? await dialog.showSaveDialog(parent, options) : await dialog.showSaveDialog(options);
  if (result.canceled || !result.filePath) return { saved: false };

  await fs.writeFile(result.filePath, buffer, { flag: 'w' });
  return { saved: true };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: '#0a111b',
    title: 'RFS Route Master v4.2.0 New Year Edition Premium',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
