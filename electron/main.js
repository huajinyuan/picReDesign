const { app, BrowserWindow, Tray, Menu } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
const http = require("http");

const PORT = 3456;
const SERVER_URL = `http://localhost:${PORT}`;

let mainWindow = null;
let tray = null;
let nextServer = null;
let isQuitting = false;

function getResourcePath() {
  return app.isPackaged
    ? path.join(process.resourcesPath, "app")
    : path.join(__dirname, "..");
}

function startNextServer() {
  const serverPath = getResourcePath();
  const serverScript = path.join(serverPath, "server.js");

  nextServer = spawn(process.execPath, [serverScript], {
    cwd: serverPath,
    env: {
      ...process.env,
      PORT: String(PORT),
      HOSTNAME: "localhost",
      NODE_ENV: "production",
      DATA_DIR: path.join(app.getPath("userData"), "data"),
    },
    stdio: "pipe",
  });

  nextServer.stdout.on("data", (data) => {
    console.log(`[Next] ${data}`);
  });

  nextServer.stderr.on("data", (data) => {
    console.error(`[Next] ${data}`);
  });

  nextServer.on("error", (err) => {
    console.error("Failed to start Next.js server:", err);
  });

  nextServer.on("close", (code) => {
    if (!isQuitting) {
      console.error(`Next.js server exited with code ${code}`);
    }
  });
}

function waitForServer(url, timeoutMs = 30000) {
  return new Promise((resolve) => {
    const start = Date.now();
    const check = () => {
      if (Date.now() - start > timeoutMs) {
        resolve(false);
        return;
      }
      http
        .get(url, (res) => {
          resolve(res.statusCode < 500);
        })
        .on("error", () => {
          setTimeout(check, 500);
        });
    };
    check();
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 600,
    title: "picReDesign",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
    autoHideMenuBar: true,
    show: false,
  });

  mainWindow.loadURL(SERVER_URL);

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  mainWindow.on("close", (e) => {
    if (!isQuitting) {
      e.preventDefault();
      mainWindow.hide();
    }
  });
}

function createTray() {
  const iconPath = app.isPackaged
    ? path.join(process.resourcesPath, "assets", "icon.png")
    : path.join(__dirname, "assets", "icon.png");

  try {
    tray = new Tray(iconPath);
  } catch {
    return;
  }

  const contextMenu = Menu.buildFromTemplate([
    { label: "picReDesign", enabled: false },
    { type: "separator" },
    {
      label: "显示窗口",
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
        }
      },
    },
    {
      label: "退出",
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setToolTip("picReDesign");
  tray.setContextMenu(contextMenu);
  tray.on("double-click", () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

function cleanup() {
  if (nextServer) {
    nextServer.kill();
    nextServer = null;
  }
}

const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.on("before-quit", () => {
    isQuitting = true;
  });

  app.on("will-quit", cleanup);

  app.on("window-all-closed", () => {
    // Keep running in tray
  });

  app.whenReady().then(async () => {
    startNextServer();

    const ready = await waitForServer(SERVER_URL);
    if (!ready) {
      console.error("Next.js server failed to start within timeout");
      app.quit();
      return;
    }

    createWindow();
    createTray();
  });
}
