# KaKa's Blog

个人技术博客源码仓库，在线地址：[https://lipeng1667.github.io](https://lipeng1667.github.io)。

基于 [Astro](https://astro.build/) 与 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure) 构建，通过 GitHub Actions 从 `source` 分支自动构建并部署到 GitHub Pages，评论系统采用自托管 [Waline](https://waline.js.org/)。

## 常用命令

```bash
# 安装依赖（Node.js 22+）
npm ci

# 本地开发预览（http://localhost:4321）
npm run dev

# 创建一篇新文章（自动生成标准 frontmatter）
npm run new-post

# 类型与模板检查
npm run check

# 生产构建（含 astro-pure check、astro check 与 astro build）
npm run build

# 代码格式化
npm run format
```

## 目录说明

- `src/content/blog/`：Markdown / MDX 博客文章
- `public/images/posts/`：本地化后的文章配图（WebP 格式）
- `src/site.config.ts`：站点信息、导航栏与 Waline 评论配置
- `src/redirects.ts`：旧版 Hexo 文章链接到新路径的 301 重定向映射
- `.github/workflows/deploy.yml`：推送 `source` 分支自动部署至 GitHub Pages

## 发布流程

1. 使用 `npm run new-post` 新建文章或编辑 `src/content/blog/` 下的文章。
2. 本地 `npm run dev` 预览确认无误后，提交并推送到 `source` 分支：
   ```bash
   git push origin source
   ```
3. GitHub Actions 将自动构建并发布到 GitHub Pages。
