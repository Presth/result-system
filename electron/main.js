const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const isDev = process.env.NODE_ENV === "development";
const db = require("./database");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  if (isDev) {
    win.loadURL("http://localhost:5173"); // Vite dev server
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, "../frontend/dist/index.html")); // production build
  }
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// ---- IPC handlers using sqlite db instance ----
ipcMain.handle("get-students", async () => {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM students", (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
});

ipcMain.handle("add-student", async (_, student) => {
  const { name, matric_no, department, level } = student;
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO students (name, matric_no, department, level) VALUES (?, ?, ?, ?)",
      [name, matric_no, department, level],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
});
