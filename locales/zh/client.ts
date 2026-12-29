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
import gatewayGame from './ui/gateway-game'
import bumperGame from './ui/bumper-game'
import game from './ui/game'
import topicsGame from './ui/topics-game'
import roiGame from './ui/roi-game'
import dataSourcesGame from './ui/data-sources-game'
import toolkitGame from './ui/toolkit-game'
import aboutGame from './ui/about-game'
import experimentsGame from './ui/experiments-game'
import alertsGame from './ui/alerts-game'
import evaluationsGame from './ui/evaluations-game'
import datasetsGame from './ui/datasets-game'
import improvementsGame from './ui/improvements-game'
import pricingGame from './ui/pricing-game'
import ghostGame from './ui/ghost-game'
import wreckGame from './ui/wreck-game'
import improvements from './ui/improvements'
import levelsScene from './ui/levels-scene'
import riverGame from './ui/river-game'
import riverScene from './ui/river-scene'
import roi from './ui/roi'
import roiMonitor from './ui/roi-monitor'
import shell from './ui/shell'
import toolkit from './ui/toolkit'
import topics from './ui/topics'
import campScene from './ui/camp-scene'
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
    'gateway-game': gatewayGame,
    'bumper-game': bumperGame,
    'topics-game': topicsGame,
    'roi-game': roiGame,
    'data-sources-game': dataSourcesGame,
    'toolkit-game': toolkitGame,
    'about-game': aboutGame,
    'experiments-game': experimentsGame,
    'alerts-game': alertsGame,
    'evaluations-game': evaluationsGame,
    'datasets-game': datasetsGame,
    'improvements-game': improvementsGame,
    'pricing-game': pricingGame,
    game,
    'ghost-game': ghostGame,
    'wreck-game': wreckGame,
    improvements: improvements,
    'levels-scene': levelsScene,
    'river-game': riverGame,
    'river-scene': riverScene,
    roi: roi,
    'roi-monitor': roiMonitor,
    shell: shell,
    toolkit: toolkit,
    topics: topics,
    'camp-scene': campScene,
    ui: ui,
    waitlist: waitlist,
  },
  pages: { home, 'not-found': notFound },
}

export default client
