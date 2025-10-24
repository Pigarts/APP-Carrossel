import { app, shell, BrowserWindow, ipcMain, dialog } from 'electron'
import path, { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset';
const fs = require('fs').promises;

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

const userDataPath = app.getPath('userData'); // ex: C:\Users\<user>\AppData\Roaming\<AppName>
const imagesDir = path.join(userDataPath, 'images');

  const imagesFolder = () => {
    if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
      return path.join(__dirname, '../renderer/images');
  } else {
      return imagesDir
    }
  } 

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    icon: icon,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),

    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
   // mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
 mainWindow.loadURL('http://localhost:5173/');

  } else {
   mainWindow.loadFile(join(__dirname, '../renderer/index.html'));

  }
}

let carouselWindow: BrowserWindow | null = null;

function createCarouselWindow(): void {
  carouselWindow = new BrowserWindow({
    fullscreen: false,
    frame: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  });

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
        carouselWindow.loadURL("http://localhost:5173/display#/display");

  } else {
    carouselWindow.loadFile(
  join(__dirname, '../renderer/index.html'),
  { hash: '/display' }
);
  }
  
  carouselWindow.on('closed', () => {
    carouselWindow = null;
  });

}


app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()
  //createCarouselWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})


app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

async function imageToBase64(imagePath) {
  try {
    const imageBuffer = await fs.readFile(imagePath);
    const base64 = imageBuffer.toString('base64');
    const extension = path.extname(imagePath).toLowerCase();
    
    let mimeType = 'image/jpeg';
    if (extension === '.png') mimeType = 'image/png';
    else if (extension === '.gif') mimeType = 'image/gif';
    else if (extension === '.bmp') mimeType = 'image/bmp';
    else if (extension === '.webp') mimeType = 'image/webp';
    
    return `data:${mimeType};base64,${base64}`;
  } catch (error) {
    console.error('Erro ao converter imagem para base64:', error);
    return null;
  }
}

const handleGetImages = async () => {
   try {




  try {
      await fs.access(imagesFolder());
    } catch {
      await fs.mkdir(imagesFolder(), { recursive: true });
    }

    const files = await fs.readdir(imagesFolder());
    const imageFiles = files.filter(file => 
      /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(file)
    );

    const imagesWithBase64 = await Promise.all(
      imageFiles.map(async (file) => {
        const imagePath = path.join(imagesFolder(), file);
        const base64 = await imageToBase64(imagePath);
        
        return {
          name: file,
          path: imagePath,
          base64: base64
        };
      })
    );
 
    return imagesWithBase64.filter(img => img.base64 !== null);
  } catch (error) {
    console.error('Erro ao obter imagens:', error);
    return [];
  }
};

// IPC Handlers
ipcMain.handle('get-images', async () => {
  try {
    // Cria o diretório se não existir
    try {
      await fs.access(imagesFolder());
    } catch {
      await fs.mkdir(imagesFolder(), { recursive: true });
    }

    const files = await fs.readdir(imagesFolder());
    const imageFiles = files.filter(file =>
      /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(file)
    );

    const imagesWithBase64 = await Promise.all(
      imageFiles.map(async (file) => {
        const imagePath = path.join(imagesFolder(), file);
        const base64 = await imageToBase64(imagePath);
        
        return {
          name: file,
          path: imagePath,
          base64: base64
        };
      })
    );

    return imagesWithBase64.filter(img => img.base64 !== null);
  } catch (error) {
    console.error('Erro ao obter imagens:', error);
    return [];
  }
});


ipcMain.handle('select-images', async () => {
  const result = await dialog.showOpenDialog({
    title: 'Selecionar imagens',
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'Imagens', extensions: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'] }
    ]
  });

  if (result.canceled) return [];
  return result.filePaths; // aqui são caminhos reais
});

ipcMain.handle('add-images', async (_, filePaths) => {
  console.log('Adicionando imagens:', filePaths);
  try {
 
    const results: Array<{ originalName: string; savedName: string; path: string }> = [];
    
    for (const filePath of filePaths) {
      const fileName = path.basename(filePath);
      const destPath = path.join(imagesFolder(), fileName);
      
      // Evita sobrescrever arquivos existentes
      let finalDestPath = destPath;
      let counter = 1;
      
      while (await fileExists(finalDestPath)) {
        const ext = path.extname(fileName);
        const name = path.basename(fileName, ext);
        finalDestPath = path.join(imagesFolder(), `${name}_${counter}${ext}`);
        counter++;
      }
      
      await fs.copyFile(filePath, finalDestPath);
      results.push({
        originalName: fileName,
        savedName: path.basename(finalDestPath),
        path: finalDestPath
      });
    }
    
    return { success: true, images: results };
  } catch (error) {
    console.error('Erro ao adicionar imagens:', error);
    return { success: false, error: error };
  } finally {
    const images = await handleGetImages();
    broadcastToAllRenderers('images-updated', images);
  }
});

ipcMain.handle('delete-image', async (_, imageName) => {
  try {
    const imagePath = path.join(imagesFolder(), imageName);
    await fs.unlink(imagePath);
    return { success: true };
  } catch (error) {
    console.error('Erro ao deletar imagem:', error);
    return { success: false, error: error };
  } finally {
    const images = await handleGetImages();
    broadcastToAllRenderers('images-updated', images);
  }
});

ipcMain.handle('open-carousel', () => {
  if (!carouselWindow) {
    createCarouselWindow();
  } else {
    carouselWindow.focus();
  }
});

ipcMain.handle('close-carousel', () => {
  if (carouselWindow) {
    carouselWindow.close();
    carouselWindow = null;
  }
});

let isPaused = false;


function broadcastToAllRenderers(channel, data) {
  const allWindows = BrowserWindow.getAllWindows();
  for (const win of allWindows) {
    win.webContents.send(channel, data);
  }
}

ipcMain.handle("pause-carousel", () => {
  isPaused = !isPaused;
  console.log("Carousel paused state:", isPaused);
  broadcastToAllRenderers("carrossel-paused", isPaused);
  return isPaused;
});

let carouselInterval = 3000; // Default interval in milliseconds

ipcMain.handle("setinterval-carousel", (_, interval: number) => {
  carouselInterval = interval;
  console.log("Carousel interval set to:", carouselInterval);
  broadcastToAllRenderers("config-updated", carouselInterval);
  return carouselInterval;
});

ipcMain.handle("gettime-interval", () => {
  return carouselInterval;
});