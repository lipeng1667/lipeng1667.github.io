import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const theme: ThemeUserConfig = {
  // [Basic]
  title: "KaKa's Blog",
  author: 'Michael Lee',
  description: 'It is more important to know where you are going than to get there quickly.',
  favicon: '/favicon.png',
  socialCard: '/images/social-card.png',
  locale: {
    lang: 'zh-CN',
    attrs: 'zh_CN',
    dateLocale: 'zh-CN',
    dateOptions: {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }
  },
  logo: {
    src: '/src/assets/avatar.jpg',
    alt: 'Michael Lee'
  },

  titleDelimiter: '•',
  prerender: true,
  npmCDN: 'https://cdn.jsdelivr.net/npm',

  head: [],
  customCss: [],

  header: {
    menu: [
      { title: '博客', link: '/blog' },
      { title: '归档', link: '/archives' },
      { title: '标签', link: '/tags' },
      { title: '关于', link: '/about' }
    ]
  },

  footer: {
    year: `© 2016 - ${new Date().getFullYear()}`,
    links: [],
    credits: true,
    social: [
      { icon: 'github', label: 'GitHub', href: 'https://github.com/lipeng1667' },
      { icon: 'rss', label: 'RSS', href: '/rss.xml' }
    ]
  },

  content: {
    externalLinks: {
      content: ' ↗',
      properties: { style: 'user-select:none' }
    },
    blogPageSize: 10,
    share: ['weibo', 'x']
  }
}

export const integ: IntegrationUserConfig = {
  links: {
    logbook: [],
    applyTip: [
      { name: 'Name', val: theme.title },
      { name: 'Desc', val: theme.description || '' },
      { name: 'Link', val: 'https://lipeng1667.github.io/' },
      { name: 'Avatar', val: 'https://lipeng1667.github.io/favicon.png' }
    ],
    cacheAvatar: false
  },
  pagefind: true,
  quote: {
    server: 'https://v1.hitokoto.cn/?c=i',
    target: `(data) => (data.hitokoto || 'Life is for sharing!')`
  },
  typography: {
    class: 'prose text-base',
    blockquoteStyle: 'normal',
    inlineCodeBlockStyle: 'modern'
  },
  mediumZoom: {
    enable: true,
    selector: '.prose .zoomable',
    options: {
      className: 'zoomable'
    }
  },
  waline: {
    enable: true,
    server: 'https://www.ykstechs.com:8443',
    showMeta: false,
    emoji: ['bmoji', 'weibo'],
    additionalConfigs: {
      locale: {
        nick: '昵称',
        mail: '邮箱',
        link: '网址',
        login: '登录（可选）',
        placeholder: '欢迎留言交流～（填写邮箱可接收回复通知）',
        reaction0: '赞'
      }
    }
  }
}

export const terms: CardListData = {
  title: '站点声明',
  list: [
    { title: '版权声明', link: '/terms/copyright' },
    { title: '免责声明', link: '/terms/disclaimer' }
  ]
}

const config = { ...theme, integ } as Config
export default config
