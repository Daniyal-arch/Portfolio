#!/usr/bin/env node

/**
 * Setup Script for Portfolio
 * Run this after installation to verify everything is working
 */

const fs = require('fs');
const path = require('path');

console.log('\n🚀 Portfolio Setup Check\n');
console.log('========================\n');

// Check Node version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion >= 18) {
  console.log('✅ Node.js version:', nodeVersion, '(OK)');
} else {
  console.log('❌ Node.js version:', nodeVersion, '(Need 18+)');
  console.log('   Please upgrade Node.js from https://nodejs.org/\n');
  process.exit(1);
}

// Check if node_modules exists
if (fs.existsSync(path.join(process.cwd(), 'node_modules'))) {
  console.log('✅ Dependencies installed');
} else {
  console.log('❌ Dependencies not installed');
  console.log('   Run: npm install\n');
  process.exit(1);
}

// Check if required files exist
const requiredFiles = [
  'package.json',
  'next.config.js',
  'tailwind.config.ts',
  'tsconfig.json',
  'app/layout.tsx',
  'app/page.tsx',
  'components/sections/Hero.tsx',
];

let missingFiles = 0;
requiredFiles.forEach((file) => {
  if (fs.existsSync(path.join(process.cwd(), file))) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} (missing)`);
    missingFiles++;
  }
});

if (missingFiles > 0) {
  console.log('\n⚠️  Some files are missing. Please check your installation.\n');
  process.exit(1);
}

// Check for customization
const heroPath = path.join(process.cwd(), 'components/sections/Hero.tsx');
const heroContent = fs.readFileSync(heroPath, 'utf-8');

console.log('\n📝 Customization Status\n');
console.log('========================\n');

if (heroContent.includes('Daniyal Khan')) {
  console.log('⚠️  Name not customized yet');
  console.log('   Update in: components/sections/Hero.tsx\n');
} else {
  console.log('✅ Name customized\n');
}

if (heroContent.includes('your.email@example.com')) {
  console.log('⚠️  Email not updated yet');
  console.log('   Update in: components/sections/Contact.tsx\n');
} else {
  console.log('✅ Email updated\n');
}

// All checks passed
console.log('========================\n');
console.log('✅ Setup complete! Ready to start.\n');
console.log('Next steps:');
console.log('  1. npm run dev       - Start development server');
console.log('  2. npm run build     - Build for production');
console.log('  3. npm start         - Start production server\n');
console.log('📖 Read QUICK_START.md for customization guide\n');
