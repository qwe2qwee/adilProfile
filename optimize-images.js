#!/usr/bin/env node

/**
 * Image Optimization Script
 *
 * This script helps compress large images in the public/assets directory.
 *
 * Requirements:
 * npm install --save-dev sharp
 *
 * Usage:
 * node optimize-images.js
 */

const fs = require('fs');
const path = require('path');

// Check if sharp is installed
let sharp;
try {
  sharp = require('sharp');
} catch (err) {
  console.error('\n❌ Error: sharp is not installed');
  console.log('\n📦 Please install it first:');
  console.log('   npm install --save-dev sharp\n');
  process.exit(1);
}

const ASSETS_DIR = path.join(__dirname, 'public', 'assets');
const BACKUP_DIR = path.join(__dirname, 'public', 'assets-backup');

// Images to optimize (large files)
const TARGET_IMAGES = [
  'grid11.png',
  'grid22.png',
  'terminal.png',
  'french-press.png',
  'Latte2.png',
  'pngegg.png'
];

async function optimizeImages() {
  console.log('🖼️  Image Optimization Started\n');

  // Create backup directory
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    console.log('📁 Created backup directory\n');
  }

  for (const image of TARGET_IMAGES) {
    const imagePath = path.join(ASSETS_DIR, image);
    const backupPath = path.join(BACKUP_DIR, image);

    if (!fs.existsSync(imagePath)) {
      console.log(`⏭️  Skipping ${image} (not found)`);
      continue;
    }

    try {
      // Backup original
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(imagePath, backupPath);
      }

      const originalStats = fs.statSync(imagePath);
      const originalSizeMB = (originalStats.size / 1024 / 1024).toFixed(2);

      console.log(`\n📸 Optimizing ${image}...`);
      console.log(`   Original size: ${originalSizeMB} MB`);

      // Optimize the image
      await sharp(imagePath)
        .resize(2048, 2048, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .png({
          quality: 80,
          compressionLevel: 9,
          palette: true
        })
        .toFile(imagePath + '.optimized');

      // Replace original with optimized
      fs.renameSync(imagePath + '.optimized', imagePath);

      const newStats = fs.statSync(imagePath);
      const newSizeMB = (newStats.size / 1024 / 1024).toFixed(2);
      const savings = ((1 - newStats.size / originalStats.size) * 100).toFixed(1);

      console.log(`   ✅ New size: ${newSizeMB} MB`);
      console.log(`   💾 Saved: ${savings}%`);
    } catch (error) {
      console.error(`   ❌ Error optimizing ${image}:`, error.message);
    }
  }

  console.log('\n\n🎉 Image optimization complete!');
  console.log(`📁 Original images backed up to: ${BACKUP_DIR}\n`);
}

optimizeImages().catch(console.error);
