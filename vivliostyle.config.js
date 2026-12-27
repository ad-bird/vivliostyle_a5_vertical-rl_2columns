// @ts-check
import { defineConfig } from '@vivliostyle/cli';

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 実行コマンドに 'build' が含まれているかで判定
const isBuild = process.argv.includes('build');

const inputDir = path.join(__dirname, '原稿');
const outputDir = path.join(__dirname, 'build_src');
const imageDir = 'image';

// build のときだけ build_src/ を生成・パス置換する
if (isBuild) {
  fs.rmSync(outputDir, { recursive: true, force: true });
  fs.mkdirSync(outputDir, { recursive: true });

  function processDir(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        processDir(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        const relPath = path.relative(inputDir, fullPath);
        const outPath = path.join(outputDir, relPath);
        let text = fs.readFileSync(fullPath, 'utf8');

        // script のパスを build 用に置換
        text = text.replace(
          /src\s*=\s*["']\.\.\/\.\.\/scripts\/ruby\.js["']/g,
          'src="../scripts/ruby.js"'
        );

        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, text, 'utf8');
      }
    }
  }

  processDir(inputDir);

  // 原稿/image/ がある場合のみコピー
  const innerImageDir = path.join(inputDir, imageDir);
  if (fs.existsSync(innerImageDir)) {
    fs.cpSync(innerImageDir, path.join(outputDir, imageDir), { recursive: true });
  }

  console.log(`build_src/ を生成しました`);
}

// preview なら '原稿'、build なら 'build_src' を参照
const srcDir = isBuild ? 'build_src' : '原稿';

export default defineConfig({
  title: "吾輩は猫である",
  author: "夏目漱石",
  language: "ja",
  //browser: "chrome@160.0.8195.19",
  //image: "ghcr.io/vivliostyle/cli:11.6.1",
  theme: ["styles/main.css", "styles/custom.css"],
   entry: [
    //ファイルへのパスは「'」や「"」ではなく「`（バッククォート）」で囲む
    //表紙
    {path:`${srcDir}/000a_表紙.md`,theme:`styles/cover.css`},
    
    //はじめに
    `${srcDir}/000b_はじめに.md`, 
    
    //目次挿入
    {rel: `contents`}, 
    
    //本文
    `${srcDir}/001.md`,
    `${srcDir}/002.md`, 
    
    //あとがき
    `${srcDir}/098_あとがき.md`, 
    
    //奥付
    {path:`${srcDir}/099_奥付.md`,theme:`styles/colophon.css`},
  ],
  toc: {
    title: "目次",
    sectionDepth: 1,
  },
});
