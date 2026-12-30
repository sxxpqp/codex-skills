#!/usr/bin/env node
// darwin-skill 成果卡片截图工具
//
// 用法:
//   node scripts/screenshot.mjs <card.html> <output.png> [--theme swiss|terminal|newspaper]
//
// 行为: 2x 高清，只截 .card 元素。截图完成后不自动打开文件（无副作用）。
//
// 回退: 若本脚本失败，可用 playwright CLI:
//   npx playwright screenshot "file://$PWD/card.html#terminal" out.png \
//     --viewport-size=960,1280 --wait-for-timeout=2000
//
// 依赖: playwright（npm i -D playwright && npx playwright install chromium）

import { readFile, writeFile, stat, unlink } from 'node:fs/promises'
import { resolve } from 'node:path'

const args = process.argv.slice(2)
if (args.length < 2) {
  console.error('用法: node scripts/screenshot.mjs <card.html> <output.png> [--theme <name>]')
  process.exit(1)
}

const [htmlPath, outPath] = args
const themeFlag = args.indexOf('--theme')
const theme = themeFlag !== -1 ? args[themeFlag + 1] : 'swiss'

const fullHtml = resolve(process.cwd(), htmlPath)
const fullOut = resolve(process.cwd(), outPath)

async function main() {
  // 1. 确认输入存在
  try {
    const s = await stat(fullHtml)
    if (!s.isFile()) throw new Error('not a file')
  } catch {
    console.error(`输入文件不存在: ${fullHtml}`)
    process.exit(1)
  }

  // 2. 读取并显式指定风格（data-theme），避免依赖 location.hash（file:// 下也可靠）
  let html = await readFile(fullHtml, 'utf8')
  if (!html.includes(`theme-${theme}`)) {
    console.warn(`警告: 模板中未见主题 ${theme}，将使用默认风格`)
  }
  html = html.replace('<body', `<body data-theme="${theme}"`, 1)

  const tmpPath = fullHtml.replace(/\.html?$/i, `.tmp-${theme}.html`)
  await writeFile(tmpPath, html, 'utf8')

  // 3. 启动 playwright
  let chromium
  try {
    ;({ chromium } = await import('playwright'))
  } catch {
    console.error('缺少 playwright。请先执行: npm i -D playwright && npx playwright install chromium')
    console.error(`或改用回退方案: npx playwright screenshot "file://<card.html>#${theme}" <out.png> --viewport-size=960,1280 --wait-for-timeout=2000`)
    process.exit(1)
  }

  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ deviceScaleFactor: 2 })
    await page.goto(`file://${tmpPath}`)
    await page.waitForLoadState('networkidle').catch(() => {})

    const card = await page.$('.card')
    if (!card) {
      console.error('未找到 .card 元素，无法裁剪')
      process.exit(1)
    }
    await card.screenshot({ path: fullOut })
    console.log(`已生成: ${fullOut}`)
  } finally {
    await browser.close()
    await unlink(tmpPath).catch(() => {})
  }
}

main().catch(err => {
  console.error('截图失败:', err && err.message ? err.message : err)
  console.error(`回退方案: npx playwright screenshot "file://<card.html>#${theme}" <out.png> --viewport-size=960,1280 --wait-for-timeout=2000`)
  process.exit(1)
})
