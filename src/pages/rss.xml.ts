import fs from 'node:fs'
import path from 'node:path'
import type { AstroGlobal, ImageMetadata } from 'astro'
import { getImage } from 'astro:assets'
import type { CollectionEntry } from 'astro:content'
import rss from '@astrojs/rss'
import type { Root } from 'mdast'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'

import { getBlogCollection, sortMDByDate } from 'astro-pure/server'
import config from 'virtual:config'

// Get dynamic import of images as a map collection
const imagesGlob = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/blog/**/*.{jpeg,jpg,png,gif,avif,webp}' // add more image formats if needed
)

const MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
}

const getHeroEnclosure = (heroSrc: string, heroUrl: string): string => {
  const cleanPath = heroSrc.split(/[?#]/)[0]
  const ext = path.extname(cleanPath).toLowerCase()
  const mimeType = MIME_TYPES[ext]
  if (!mimeType) return ''

  let length: number | undefined
  if (cleanPath.startsWith('/')) {
    const publicFile = path.join(process.cwd(), 'public', cleanPath)
    if (fs.existsSync(publicFile)) {
      length = fs.statSync(publicFile).size
    }
  }

  if (!length) return ''
  return `<enclosure url="${heroUrl}" length="${length}" type="${mimeType}" />`
}

const renderContent = async (post: CollectionEntry<'blog'>, site: URL) => {
  // Replace image links with the correct path
  function remarkReplaceImageLink() {
    /**
     * @param {Root} tree
     */
    return async (tree: Root) => {
      const promises: Promise<void>[] = []
      const postDir = post.id.includes('/') ? post.id.slice(0, post.id.lastIndexOf('/')) : ''
      visit(tree, 'image', (node) => {
        if (/^(https?:|data:)/.test(node.url)) return

        if (node.url.startsWith('/')) {
          node.url = new URL(node.url, site).href
          return
        }

        const relPath = node.url.replace(/^\.\//, '')
        const candidates = [
          `/src/content/blog/${post.id}/${relPath}`,
          postDir ? `/src/content/blog/${postDir}/${relPath}` : `/src/content/blog/${relPath}`
        ]
        const loader = candidates.map((p) => imagesGlob[p]).find(Boolean)
        if (loader) {
          const promise = loader().then(async (res) => {
            const imagePath = res?.default
            if (imagePath) {
              node.url = new URL((await getImage({ src: imagePath })).src, site).href
            }
          })
          promises.push(promise)
        }
      })
      await Promise.all(promises)
    }
  }

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkReplaceImageLink)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(post.body)

  return String(file)
}

const GET = async (context: AstroGlobal) => {
  const allPostsByDate = sortMDByDate(await getBlogCollection()) as CollectionEntry<'blog'>[]
  const siteUrl = context.site ?? new URL(import.meta.env.SITE)

  return rss({
    // Basic configs
    trailingSlash: false,
    xmlns: { h: 'http://www.w3.org/TR/html4/', atom: 'http://www.w3.org/2005/Atom' },
    stylesheet: '/scripts/pretty-feed-v3.xsl',

    // Contents
    title: config.title,
    description: config.description,
    site: import.meta.env.SITE,
    items: await Promise.all(
      allPostsByDate.map(async (post) => {
        const heroSrc = post.data.heroImage
          ? typeof post.data.heroImage.src === 'string'
            ? post.data.heroImage.src
            : post.data.heroImage.src.src
          : undefined
        const heroUrl = heroSrc ? new URL(heroSrc, siteUrl).href : undefined
        const customParts = [
          heroUrl ? `<h:img src="${heroUrl}" />` : '',
          heroSrc && heroUrl ? getHeroEnclosure(heroSrc, heroUrl) : '',
          post.data.updatedDate
            ? `<atom:updated>${post.data.updatedDate.toISOString()}</atom:updated>`
            : ''
        ].filter(Boolean)

        return {
          pubDate: post.data.publishDate,
          link: `/blog/${post.id}`,
          // `pubDate` intentionally stays on `publishDate` so aggregators do not re-flow an
          // edited post as new. `atom:updated` lets readers that support it detect the edit.
          ...(customParts.length > 0 ? { customData: customParts.join('\n          ') } : {}),
          content: await renderContent(post, siteUrl),
          ...post.data
        }
      })
    )
  })
}

export { GET }
