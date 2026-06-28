import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

const RED = '[#e11a21]';
const YELLOW = '[#fecf3a]';
const CREAM = '[#fbf8f0]';
const DARK = '[#1b1b1b]';

walkDir('c:\\Users\\Iqbal\\Documents\\.CODE\\fullstack\\src', (filePath) => {
  if (filePath.endsWith('.svelte') || filePath.endsWith('.css') || filePath.endsWith('.html') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Backgrounds
    content = content.replace(/bg-slate-900/g, `bg-${CREAM}`);
    content = content.replace(/bg-slate-800/g, 'bg-white');
    content = content.replace(/bg-\[\#0f172a\]/g, `bg-${CREAM}`);
    content = content.replace(/bg-\[\#1e293b\]/g, 'bg-white');
    
    // Borders
    content = content.replace(/border-slate-[789]00/g, 'border-gray-200');
    content = content.replace(/border-white\/10/g, 'border-black/5');
    content = content.replace(/border-white\/20/g, 'border-black/10');

    // Texts
    content = content.replace(/text-slate-300/g, 'text-gray-600');
    content = content.replace(/text-slate-400/g, 'text-gray-500');
    // Be careful with text-white inside buttons, maybe we leave it if it's next to bg-red, but generally:
    // We will just replace text-white with text-[#1b1b1b] and fix manually if needed.
    content = content.replace(/text-white/g, `text-${DARK}`);
    
    // Accents (Sky/Blue to Red/Yellow)
    content = content.replace(/sky-400/g, RED);
    content = content.replace(/sky-500/g, RED);
    content = content.replace(/blue-500/g, RED);
    content = content.replace(/blue-600/g, RED);
    content = content.replace(/blue-400/g, RED);
	content = content.replace(/cyan-400/g, RED);
    content = content.replace(/cyan-500/g, RED);
    
    // Hovers (Malakabooks text hovering turns text red/black and bg yellow)
    content = content.replace(new RegExp(`hover:text-${DARK}`, 'g'), `hover:text-${RED}`);
    content = content.replace(/hover:bg-slate-800/g, `hover:bg-${YELLOW}`);
    content = content.replace(/hover:bg-white/g, `hover:bg-${YELLOW}`); 

    // HTML defaults malakabooks theme
    if (filePath.endsWith('app.html')) {
        content = content.replace(/background-color: #0f172a;/g, 'background-color: #fbf8f0;');
        content = content.replace(/color: #ffffff;/g, 'color: #1b1b1b;');
    }
    
    // app.css roots malakabooks theme
    if (filePath.endsWith('app.css')) {
        content = content.replace(/--bg-main: #f8fafc;/g, '--bg-main: #fbf8f0;');
        content = content.replace(/--bg-card: #ffffff;/g, '--bg-card: #ffffff;');
        content = content.replace(/--text-main: #0f172a;/g, '--text-main: #1b1b1b;');
        
        // Disable dark mode for malakabooks or invert it cleanly
        content = content.replace(/--bg-main: #0f172a;/g, '--bg-main: #fbf8f0; /* overridden */');
        content = content.replace(/--bg-card: #1e293b;/g, '--bg-card: #ffffff; /* overridden */');
        content = content.replace(/--text-main: #ffffff;/g, '--text-main: #1b1b1b; /* overridden */');
        
        // Add hover classes
        if(!content.includes('malaka-hover')) {
            content += `\n\n/* Malakabooks Theme Classes */\n.highlight-yellow { transition: background-color 0.2s, color 0.2s; cursor: pointer; }\n.highlight-yellow:hover { background-color: #fde047; color: #000 !important; }\n`;
            content += `.malaka-hover { position: relative; display: inline-block; color: inherit; text-decoration: none; transition: color 0.3s ease; }\n.malaka-hover::after { content: ''; position: absolute; width: 100%; height: 2px; bottom: 0; left: 0; background-color: #e11a21; visibility: hidden; transform: scaleX(0); transition: all 0.3s ease-in-out; transform-origin: bottom left; }\n.malaka-hover:hover { color: #e11a21; }\n.malaka-hover:hover::after { visibility: visible; transform: scaleX(1); }`;
        }
    }

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Updated: ' + filePath);
    }
  }
});
