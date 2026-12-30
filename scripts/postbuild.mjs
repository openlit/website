import rss from './rss.mjs'
import './resize-images.mjs'

async function postbuild() {
  await rss()
}

postbuild()
