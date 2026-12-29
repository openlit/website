/* Where a game's score can be shared, and the page each place opens to write the post. */

const POST = {
  x: (text: string, url: string) => ['https://x.com/intent/post', { text, url }],
  // Its share page takes only a link, so this opens the post box with the words in it.
  linkedin: (text: string, url: string) => [
    'https://www.linkedin.com/feed/',
    { shareActive: 'true', text: `${text}\n\n${url}` },
  ],
  reddit: (text: string, url: string) => ['https://www.reddit.com/submit', { url, title: text }],
  whatsapp: (text: string, url: string) => ['https://wa.me/', { text: `${text} ${url}` }],
  telegram: (text: string, url: string) => ['https://t.me/share/url', { url, text }],
} satisfies Record<string, (text: string, url: string) => [string, Record<string, string>]>

export type Place = keyof typeof POST

/** The address that opens a place's own post box, filled in. Nothing is posted until they post it. */
export function shareLink(place: Place, text: string, url: string) {
  const [to, fields] = POST[place](text, url)
  // Not URLSearchParams: its "+" for a space shows up as a plus in some apps.
  const query = Object.entries(fields).map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
  return `${to}?${query.join('&')}`
}
