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

    // Fix invalid tailwind classes
    content = content.replace(/bg-gray-1000/g, 'bg-[#1b1b1b]');
    
    // Fix gradients
    content = content.replace(/hover:from-blue-700/g, 'hover:from-[#c8161d]');
    content = content.replace(/hover:to-blue-700/g, 'hover:to-[#c8161d]');
    content = content.replace(/to-slate-400/g, 'to-[#fecf3a]');
    content = content.replace(/to-slate-500/g, 'to-[#fecf3a]');
    content = content.replace(/to-slate-600/g, 'to-[#fecf3a]');
    
    // Fix remaining blue classes that were missed
    content = content.replace(/from-blue-[1-9]00(\/[0-9]+)?/g, 'from-[#e11a21]$1');
    content = content.replace(/to-blue-[1-9]00(\/[0-9]+)?/g, 'to-[#e11a21]$1');
    content = content.replace(/bg-blue-[1-9]00/g, 'bg-[#e11a21]');
    content = content.replace(/text-blue-[1-9]00/g, 'text-[#e11a21]');
    content = content.replace(/border-blue-[1-9]00/g, 'border-[#e11a21]');

    content = content.replace(/from-blue-50(\/[0-9]+)?/g, 'from-[#fecf3a]/10');
    content = content.replace(/to-blue-50(\/[0-9]+)?/g, 'to-[#fecf3a]/10');
    
    // Fix text-slate
    content = content.replace(/text-slate-500/g, 'text-gray-500');
    content = content.replace(/text-slate-600/g, 'text-gray-600');
    
    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Fixed gradients in: ' + filePath);
    }
  }
});
