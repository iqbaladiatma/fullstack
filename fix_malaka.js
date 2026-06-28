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
  if (filePath.endsWith('.svelte') || filePath.endsWith('.css') || filePath.endsWith('.html') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    content = content.replace(/text-gray-300/g, 'text-gray-700');
    content = content.replace(/text-gray-400/g, 'text-gray-600');
    content = content.replace(/text-gray-500/g, 'text-gray-600');
    
    // Convert previous faint hovers to solid malakabooks yellow
    content = content.replace(/hover:bg-\[\#fecf3a\]\/5/g, 'hover:bg-[#fecf3a] highlight-yellow');
    content = content.replace(/bg-\[\#fecf3a\]\/5/g, 'bg-[#fecf3a]');
    
    content = content.replace(/bg-white\/5/g, 'bg-gray-100');
    content = content.replace(/bg-white\/20/g, 'bg-gray-200');
    content = content.replace(/border-white\/5/g, 'border-gray-200');
    content = content.replace(/bg-black\/20/g, 'bg-gray-200');
    content = content.replace(/text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-[46]00/g, 'text-[#e11a21]'); // fixing gradients on white bg
    
    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Fixed: ' + filePath);
    }
  }
});
