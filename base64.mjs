import fs from 'fs';
const img = fs.readFileSync('public/logo.png');
const base64 = 'data:image/png;base64,' + img.toString('base64');
let code = fs.readFileSync('standalone-export/OttobonTemplate.tsx', 'utf8');
code = code.split('"/logo.png"').join('"' + base64 + '"');
fs.writeFileSync('standalone-export/OttobonTemplate.tsx', code);
console.log('Base64 injected!');
