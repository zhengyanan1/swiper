import fs from 'fs-extra';
import path from 'path';
import { execSync } from 'child_process';

async function copyDir(src, dest) {
  try {
    await fs.copy(src, dest);
    console.log('swiper复制完成');
  } catch (err) {
    console.error('swiper复制过程中出错:', err);
  }
}

// 使用方法
const sourceDir = path.join(process.cwd(), 'dist');
const targetDir = path.join(process.cwd(), '../react-demos/node_modules/swiper');
console.log('sourceDir:', sourceDir);
console.log('targetDir:', targetDir);
async function run() {
  await copyDir(sourceDir, targetDir);

  execSync('cd ../react-demos && yarn build');
}

run();