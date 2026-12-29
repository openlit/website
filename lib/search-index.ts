import competitors from 'data/comparisons'
import { allCoreContent, sortPosts } from './content'
import { allBlogs } from './posts'
import BEST_GUIDES from 'data/best-guides'
import { HOME_TITLE } from '@/data/home'
import { FEATURES } from 'data/features'

export type SearchItem = {
  id: string
  title: string
  description?: string
  href: string
  category: 'Page' | 'Blog' | 'Compare' | 'Docs'
  keywords?: string
  external?: boolean
}

const PAGES: SearchItem[] = [
  {
    id: 'page-home',
    title: 'Home',
    description: HOME_TITLE,
    href: '/',
    category: 'Page',
    keywords: 'openlit landing ai cost roi agents',
  },
  {
    id: 'page-pricing',
    title: 'Pricing',
    description: 'OpenLIT pricing and plans',
    href: '/pricing',
    category: 'Page',
    keywords: 'plans cost free self-host',
  },
  {
    id: 'page-compare',
    title: 'Compare',
    description: 'Compare OpenLIT with other agent observability and evals tools',
    href: '/compare',
    category: 'Page',
    keywords: 'vs competitors alternatives agent observability',
  },
  {
    id: 'page-blogs',
    title: 'Blogs',
    description: 'Posts on AI cost and ROI, AI agents and observability',
    href: '/blogs',
    category: 'Page',
    keywords: 'posts articles news',
  },
  {
    id: 'page-videos',
    title: 'Videos',
    description: 'OpenLIT YouTube demos, talks, and deep dives',
    href: '/videos',
    category: 'Page',
    keywords: 'youtube videos demos talks webinars',
  },
  {
    id: 'page-shorts',
    title: 'Shorts',
    description: 'OpenLIT YouTube Shorts: quick tips on AI agent cost, ROI and tracing',
    href: '/shorts',
    category: 'Page',
    keywords: 'youtube shorts vertical clips tips',
  },
  {
    id: 'page-about',
    title: 'About Us',
    description: 'Learn about the OpenLIT team and mission',
    href: '/about-us',
    category: 'Page',
    keywords: 'company team',
  },
  {
    id: 'page-privacy',
    title: 'Privacy Policy',
    href: '/privacy-policy',
    category: 'Page',
  },
  {
    id: 'page-terms',
    title: 'Terms of Service',
    href: '/terms',
    category: 'Page',
  },
  {
    id: 'docs-overview',
    title: 'Documentation',
    description: 'OpenLIT docs overview',
    href: 'https://docs.openlit.io/latest/overview',
    category: 'Docs',
    external: true,
    keywords: 'docs guide sdk',
  },
  {
    id: 'docs-quickstart',
    title: 'Quickstart',
    description: 'Get started with OpenLIT',
    href: 'https://docs.openlit.io/latest/openlit/quickstart-ai-observability',
    category: 'Docs',
    external: true,
    keywords: 'install setup',
  },
  {
    id: 'docs-dashboards',
    title: 'Dashboards',
    description: 'LLM dashboards documentation',
    href: 'https://docs.openlit.io/latest/openlit/dashboards/overview',
    category: 'Docs',
    external: true,
  },
  {
    id: 'page-guides',
    title: 'Guides',
    description: 'Best LLM and AI agent observability platforms compared',
    href: '/guides',
    category: 'Page',
    keywords: 'best top llm observability agent observability platforms tools self-hosted',
  },
  {
    id: 'page-features',
    title: 'Features',
    description: 'Every OpenLIT Platform feature',
    href: '/features',
    category: 'Page',
    keywords: 'features platform product gateway evaluations experiments datasets',
  },
  ...FEATURES.map((f) => ({
    id: `feature-${f.slug}`,
    title: f.name,
    description: f.summary,
    href: `/features/${f.slug}`,
    category: 'Page' as const,
    keywords: `feature ${f.section} ${f.capabilities.map((c) => c.title).join(' ')}`,
  })),
  ...BEST_GUIDES.map((guide) => ({
    id: `guide-${guide.slug}`,
    title: guide.title,
    description: guide.description,
    href: `/guides/${guide.slug}`,
    category: 'Page' as const,
    keywords: guide.keywords.join(' '),
  })),
  ...competitors.map((competitor) => ({
    id: `compare-${competitor.slug}`,
    title: `OpenLIT vs ${competitor.name}`,
    description: competitor.description,
    href: `/compare/${competitor.slug}`,
    category: 'Compare' as const,
    keywords: `${competitor.name} vs openlit alternative comparison`,
  })),
]

/** Every page, feature, guide, comparison and post, newest post first. */
export const searchItems = (): SearchItem[] => [
  ...PAGES,
  ...allCoreContent(sortPosts(allBlogs))
    .filter((post) => !post.draft)
    .map((post) => ({
      id: `blog-${post.slug}`,
      title: post.title,
      description: post.summary,
      href: `/${post.path}`,
      category: 'Blog' as const,
      keywords: post.tags.join(' '),
    })),
]
