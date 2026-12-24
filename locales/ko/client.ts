import type { LocaleWords } from 'lib/i18n/words'
import * as home from './pages/home'
import * as notFound from './pages/not-found'
import aiAssistant from './ui/ai-assistant'
import alerts from './ui/alerts'
import cfWhy from './ui/cf-why'
import cvHeroBits from './ui/cv-hero-bits'
import dashboards from './ui/dashboards'
import dataSources from './ui/data-sources'
import datasets from './ui/datasets'
import evaluations from './ui/evaluations'
import experiments from './ui/experiments'
import explore from './ui/explore'
import gateway from './ui/gateway'
import improvements from './ui/improvements'
import levelsScene from './ui/levels-scene'
import riverGame from './ui/river-game'
import riverScene from './ui/river-scene'
import roi from './ui/roi'
import roiMonitor from './ui/roi-monitor'
import shell from './ui/shell'
import toolkit from './ui/toolkit'
import topics from './ui/topics'
import townScene from './ui/town-scene'
import ui from './ui/ui'
import waitlist from './ui/waitlist'

/** The words components need in the browser, downloaded only by readers of this language. */
const client: LocaleWords = {
  ui: {
    'ai-assistant': aiAssistant,
    alerts: alerts,
    'cf-why': cfWhy,
    'cv-hero-bits': cvHeroBits,
    dashboards: dashboards,
    'data-sources': dataSources,
    datasets: datasets,
    evaluations: evaluations,
    experiments: experiments,
    explore: explore,
    gateway: gateway,
    improvements: improvements,
    'levels-scene': levelsScene,
    'river-game': riverGame,
    'river-scene': riverScene,
    roi: roi,
    'roi-monitor': roiMonitor,
    shell: shell,
    toolkit: toolkit,
    topics: topics,
    'town-scene': townScene,
    ui: ui,
    waitlist: waitlist,
  },
  pages: { home, 'not-found': notFound },
}

export default client
