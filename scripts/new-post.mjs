#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: npm run new-post -- "文章标题" [--slug custom-slug] [--tags Tag1,Tag2]`)
  process.exit(0)
}

let title = ''
let slug = ''
let tags = []

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--slug' && args[i + 1]) {
    slug = args[++i]
  } else if (args[i] === '--tags' && args[i + 1]) {
    tags = args[++i]
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
  } else if (!title) {
    title = args[i]
  }
}

if (!title) {
  console.error('Error: 请提供文章标题')
  process.exit(1)
}

const now = new Date()
const pad = (n) => String(n).padStart(2, '0')
const datePart = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
const timePart = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
const tzOffset = -now.getTimezoneOffset()
const tzSign = tzOffset >= 0 ? '+' : '-'
const tzStr = `${tzSign}${pad(Math.floor(Math.abs(tzOffset) / 60))}:${pad(Math.abs(tzOffset) % 60)}`
const isoDate = `${datePart}T${timePart}${tzStr}`

const safeSlug = (slug || title)
  .trim()
  .toLowerCase()
  .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
  .replace(/^-+|-+$/g, '')

const fileName = `${datePart}-${safeSlug}.md`
const outPath = path.join(process.cwd(), 'src', 'content', 'blog', fileName)

if (fs.existsSync(outPath)) {
  console.error(`Error: 文件已存在: ${outPath}`)
  process.exit(1)
}

const tagsYaml =
  tags.length > 0
    ? `tags:\n${tags.map((t) => `  - "${t.replace(/"/g, '\\"')}"`).join('\n')}`
    : `tags:\n  - "技术杂谈"`

const content = `---
title: "${title.replace(/"/g, '\\"')}"
description: ""
publishDate: ${isoDate}
${tagsYaml}
language: "Chinese"
draft: true
---

在这里开始正文写作...
`

fs.writeFileSync(outPath, content, 'utf8')
console.log(`Created new post: ${outPath}`)
