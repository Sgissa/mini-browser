// app will manage the life cycle of our app
// BrowserWindow will allow is to create a window
const { app, BrowserWindow } = require("electron");

// function to create a instace of a new window
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,

    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });
  // Loading content inside the window
  // win.loadURL("https://google.com/");
  // win.webContents.openDevTools();
  win.loadFile("index.html");
}
// app event when ready()

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
