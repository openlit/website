'use client'

import { useEffect, useState } from 'react'
import { CopyIcon, EllipsisIcon, Share2Icon, StarIcon } from 'lucide-react'
import siteMetadata from '@/data/siteMetadata'
import {
  LinkedinIcon,
  RedditIcon,
  TelegramIcon,
  WhatsappIcon,
  XBrandIcon,
} from '@/components/ui/brand-icons'
import { Button } from '@/components/ui/button'
import { Menu, MenuAction, MenuLink, MenuSeparator, MenuTrigger } from '@/components/ui/menu'
import type { Locale } from 'lib/i18n/config'
import { words } from 'lib/i18n/words'
import { scorePath, scoreText, type GameName } from 'lib/score'
import { shareLink } from 'lib/share'
import en from '@/locales/en/ui/game'

const GAME = words('game', en)

const PLACES = [
  { place: 'x', name: 'X', Icon: XBrandIcon },
  { place: 'linkedin', name: 'LinkedIn', Icon: LinkedinIcon },
  { place: 'reddit', name: 'Reddit', Icon: RedditIcon },
  { place: 'whatsapp', name: 'WhatsApp', Icon: WhatsappIcon },
  { place: 'telegram', name: 'Telegram', Icon: TelegramIcon },
] as const

/**
 * What a finished game offers besides another go. Share puts the game's own line
 * about the score in each place's own way, with the score's address, whose preview
 * is a card with the score on it (lib/score-page.ts); the visitor posts it
 * themselves. Star asks for one on GitHub, and asks harder once they've shared.
 */
export function GameShare({
  game,
  score,
  locale,
}: {
  game: GameName
  score: number
  locale: Locale
}) {
  const g = GAME[locale]
  const t = g.share
  const brag = g.brag[game](scoreText(locale, game, score))
  const url = siteMetadata.siteUrl + scorePath(locale, game, score)
  const message = `${t.message.x(brag)} ${url}`
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<boolean>()
  const [shared, setShared] = useState(false)

  useEffect(() => {
    if (copied === undefined) return
    const done = setTimeout(() => setCopied(undefined), 2000)
    return () => clearTimeout(done)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setShared(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      {score >= 1 ? (
        <>
          {/* A press outside the menu closes it, and doesn't start the next game. */}
          {open ? <div className="pointer-events-auto absolute inset-0" /> : null}
          <Menu
            label={t.menu}
            className="pointer-events-auto"
            onOpenChange={setOpen}
            trigger={
              <MenuTrigger render={<Button variant="outline" className="bg-shell-bg" />}>
                <Share2Icon aria-hidden />
                <span aria-live="polite">
                  {copied === undefined ? t.button : copied ? t.copied : t.notCopied}
                </span>
              </MenuTrigger>
            }
          >
            {PLACES.map(({ place, name, Icon }) => (
              <MenuLink
                key={place}
                href={shareLink(place, t.message[place](brag), url)}
                onClick={() => setShared(true)}
              >
                <Icon />
                {name}
              </MenuLink>
            ))}
            <MenuSeparator />
            <MenuAction onSelect={copy}>
              <CopyIcon aria-hidden />
              {t.copy}
            </MenuAction>
            {typeof navigator.share === 'function' ? (
              <MenuAction
                onSelect={() => {
                  // Closing the sheet without sharing is an error to the browser, not to us.
                  navigator.share({ text: message }).then(
                    () => setShared(true),
                    () => {}
                  )
                }}
              >
                <EllipsisIcon aria-hidden />
                {t.more}
              </MenuAction>
            ) : null}
          </Menu>
        </>
      ) : null}
      <Button
        href={siteMetadata.siteRepo}
        external
        variant="outline"
        ring={shared}
        className="pointer-events-auto bg-shell-bg"
      >
        <StarIcon aria-hidden />
        {shared ? g.starNow : g.star}
      </Button>
    </>
  )
}
