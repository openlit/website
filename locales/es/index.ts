import type { LocaleWords } from 'lib/i18n/words'
import client from './client'
import cfTeam from './ui/cf-team'
import cvHome from './ui/cv-home'
import trustedRetro from './ui/trusted-retro'
import * as aboutPage from './pages/about'
import * as bestGuidesPage from './pages/best-guides'
import * as comparePage from './pages/compare'
import * as comparisonsPage from './pages/comparisons'
import * as contactPage from './pages/contact'
import * as featuresPage from './pages/features'
import * as guidesPage from './pages/guides'
import * as homePage from './pages/home'
import * as notFoundPage from './pages/not-found'
import * as pricingPage from './pages/pricing'
import * as privacyPolicyPage from './pages/privacy-policy'
import * as sandboxPage from './pages/sandbox'
import * as termsPage from './pages/terms'

/** Every word in this language, for the server (locales/register.ts). */
const all: LocaleWords = {
  ui: { ...client.ui, 'cf-team': cfTeam, 'cv-home': cvHome, 'trusted-retro': trustedRetro },
  pages: {
    about: aboutPage,
    'best-guides': bestGuidesPage,
    compare: comparePage,
    comparisons: comparisonsPage,
    contact: contactPage,
    features: featuresPage,
    guides: guidesPage,
    home: homePage,
    'not-found': notFoundPage,
    pricing: pricingPage,
    'privacy-policy': privacyPolicyPage,
    sandbox: sandboxPage,
    terms: termsPage,
  },
}

export default all
