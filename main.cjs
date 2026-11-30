const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
function createWindow() {
 const win = new BrowserWindow({width:1440,height:960,minWidth:900,minHeight:650,show:false,autoHideMenuBar:true,backgroundColor:'#f3f7f4',title:'Invoice Studio',webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
 win.once('ready-to-show',()=>win.show());
 win.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://')||url.startsWith('http://'))shell.openExternal(url);return {action:'deny'};});
 win.loadFile(path.join(__dirname,'index.html'));
}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
