import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('c:\\Users\\Iqbal\\Documents\\.CODE\\fullstack\\src', (filePath) => {
  if (filePath.endsWith('.svelte') || filePath.endsWith('.css') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    // Replace cyan/purple/pink with aesthetic blues
    content = content.replace(/cyan/g, 'sky');
    content = content.replace(/purple/g, 'blue');
    content = content.replace(/pink/g, 'slate');
    
    // Replace deep space background colors with elegant deep slate blue and card gray
    content = content.replace(/#030014/g, '#0f172a'); 
    content = content.replace(/#0a0a1a/gi, '#1e293b'); 
    
    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Updated: ' + filePath);
    }
  }
});
