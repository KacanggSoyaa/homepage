// MusicTeaser.jsx — the homepage's door into the self-hosted player.
//
// It reads the shared engine, so the transport here is not a second player: it
// plays whatever the dock would, and the link opens the same /music page.

import { Link } from 'react-router-dom'
import { usePlayer } from '../player/PlayerContext.jsx'
import { Transport } from '../player/PlayerControls.jsx'

export default function MusicTeaser() {
  const { playlists, playlist, track } = usePlayer()

  // With an empty library there is no track to describe. The /music page
  // explains the empty state; the homepage simply omits the section.
  if (!playlists.length || !track) return null

  return (
    <section id="music" className="container-page relative z-10 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Soundtrack
            <span className="px-2 text-ink-600/50 dark:text-paper-50/30">/</span>
            on repeat
          </p>
          <h2 className="mt-5 font-display text-3xl font-medium tracking-tight sm:text-4xl">
            The songs I keep coming back to
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-700 dark:text-paper-200/70">
            Playlists hosted on this site rather than streamed somewhere else —
            real shuffle, loop and seek, with nothing to sign into.
          </p>
          <Link
            to={`/music/${playlist.id}`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink-900 transition-colors hover:text-blue dark:text-paper-50 dark:hover:text-cyan"
          >
            Open the player <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="glass rounded-lg border border-ink-200/15 dark:border-paper-50/10 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-ink-900/5 dark:bg-paper-50/5 border-b border-ink-200/10 dark:border-paper-50/10">
            <span className="w-2 h-2 rounded-full bg-blue/70 shrink-0" />
            <span className="font-mono text-xs text-ink-600 dark:text-paper-200/60 truncate">
              {playlist.title.toLowerCase()}.m3u
            </span>
            <span className="ml-auto font-mono text-[11px] text-ink-600 dark:text-paper-200/50 shrink-0">
              {playlist.tracks.length} tracks
            </span>
          </div>

          <div className="p-4 sm:p-5">
            <div className="min-w-0">
              <p className="font-mono text-sm font-semibold truncate">{track.title}</p>
              <p className="font-mono text-[11px] text-ink-600 dark:text-paper-200/60 truncate">
                {track.artist} · {playlist.title}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center">
              <Transport size="sm" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
