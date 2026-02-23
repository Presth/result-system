const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  getStudents: () => ipcRenderer.invoke("get-students"),
  addStudent: (data) => ipcRenderer.invoke("add-student", data),
  // add more handlers as needed (generate-pdf, fetch-template, etc.)
});
