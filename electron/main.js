/**
 * Electron main process
 * Handles window creation, IPC communication, and Python backend management
 */

const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const fs = require('fs');

let mainWindow;
let pythonProcess;

const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
const BACKEND_PORT = 8000;

/**
 * Start Python backend server
 */
function startPythonBackend() {
  const pythonScript = path.join(
    isDev ? __dirname : process.resourcesPath,
    isDev ? '../backend/main.py' : 'backend/main.py'
  );

  console.log('Starting Python backend:', pythonScript);

  try {
    pythonProcess = spawn('python', [pythonScript], {
      stdio: ['pipe', 'pipe', 'pipe'],
      detached: false
    });

    pythonProcess.stdout.on('data', (data) => {
      console.log(`Python: ${data}`);
    });

    pythonProcess.stderr.on('data', (data) => {
      console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', (code) => {
      console.log(`Python process exited with code ${code}`);
    });

    pythonProcess.on('error', (err) => {
      console.error('Failed to start Python process:', err);
      dialog.showErrorBox(
        'Backend Error',
        'Failed to start the analysis backend. Please ensure Python is installed.'
      );
    });

    return true;
  } catch (error) {
    console.error('Error starting Python backend:', error);
    return false;
  }
}

/**
 * Stop Python backend server
 */
function stopPythonBackend() {
  if (pythonProcess) {
    console.log('Stopping Python backend...');
    pythonProcess.kill();
    pythonProcess = null;
  }
}

/**
 * Create the main application window
 */
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    title: 'AI Audio Deepfake Detector',
    icon: path.join(__dirname, '../assets/icon.png'),
    backgroundColor: '#0f172a',
    show: false
  });

  // Load the app
  const startURL = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../build/index.html')}`;

  mainWindow.loadURL(startURL);

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Open DevTools in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

/**
 * IPC Handlers
 */

// Open file dialog
ipcMain.handle('dialog:openFile', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Audio Files', extensions: ['wav', 'mp3', 'flac', 'ogg', 'm4a'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths[0];
  }
  return null;
});

// Get backend URL
ipcMain.handle('get:backendURL', () => {
  return `http://127.0.0.1:${BACKEND_PORT}`;
});

// Check if file exists
ipcMain.handle('fs:exists', (event, filePath) => {
  return fs.existsSync(filePath);
});

// Read file as buffer
ipcMain.handle('fs:readFile', async (event, filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);
    return buffer;
  } catch (error) {
    console.error('Error reading file:', error);
    throw error;
  }
});

// Save analysis results
ipcMain.handle('fs:saveResults', async (event, data) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: 'analysis-results.json',
    filters: [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePath) {
    fs.writeFileSync(result.filePath, JSON.stringify(data, null, 2));
    return result.filePath;
  }
  return null;
});

/**
 * App lifecycle
 */

app.whenReady().then(() => {
  // Start Python backend
  const backendStarted = startPythonBackend();

  if (!backendStarted) {
    console.warn('Backend failed to start, but continuing...');
  }

  // Wait a bit for backend to initialize, then create window
  setTimeout(() => {
    createWindow();
  }, 2000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  stopPythonBackend();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopPythonBackend();
});

app.on('will-quit', () => {
  stopPythonBackend();
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error);
});
