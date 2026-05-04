import fs from 'fs';
import path from 'path';

const srcDir = './src';
const outDir = './standalone-export';
const outFile = path.join(outDir, 'OttobonTemplate.tsx');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir);
}

const componentFiles = [
  'ui/etheral-shadow.tsx',
  'ui/infinite-ticker.tsx',
  'ui/hero-parallax.tsx', // let's try to catch any ui components used just in case
  'AttendanceModes.tsx',
  'FinalCTA.tsx',
  'Footer.tsx',
  'Hero.tsx',
  'Locations.tsx',
  'Navbar.tsx',
  'Pricing.tsx',
  'Problem.tsx',
  'Schedule.tsx',
  'Skills.tsx',
  'SocialProof.tsx',
  'Solution.tsx',
  'StatBar.tsx',
  'Tracks.tsx'
];

let globalImports = [
  "import React, { useState, useEffect, useRef } from 'react';",
  "import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'motion/react';", 
  "import { clsx, type ClassValue } from 'clsx';",
  "import { twMerge } from 'tailwind-merge';",
  "import { ChevronDown, Menu, X, ArrowLeft, ArrowRight, Code, Cpu, MessageSquare, BrainCircuit, Terminal, Briefcase, Award, CheckCircle2, Navigation2, FilePlus2, Blocks, Cpu as CpuIcon, Play, Pause, ChevronLeft, MapPin } from 'lucide-react';"
];

let utilityFunctions = `
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

let mergedCode = [];

for (const comp of componentFiles) {
  const compPath = path.join(srcDir, 'components', comp);
  if (fs.existsSync(compPath)) {
    let code = fs.readFileSync(compPath, 'utf8');

    code = code.replace(/export default function ([A-Za-z0-9_]+)/g, 'function $1');
    code = code.replace(/export function ([A-Za-z0-9_]+)/g, 'function $1');
    
    mergedCode.push(`/* --- Component: ${comp} --- */\n${code}`);
  }
}

if (fs.existsSync(path.join(srcDir, 'App.tsx'))) {
    let appCode = fs.readFileSync(path.join(srcDir, 'App.tsx'), 'utf8');
    appCode = appCode.replace(/export default function App/g, 'export default function OttobonTemplate');
    mergedCode.push(`/* --- Entry Point --- */\n${appCode}`);
}

const finalCode = globalImports.join('\n') + '\n\n' + utilityFunctions + '\n' + mergedCode.join('\n\n');

const cleanedCode = finalCode.split('\n').filter(line => !line.trim().startsWith('import ')).join('\n');
const fixedCode = globalImports.join('\n') + '\n' + cleanedCode;

fs.writeFileSync(outFile, fixedCode, 'utf8');
console.log('Successfully consolidated to ' + outFile);
