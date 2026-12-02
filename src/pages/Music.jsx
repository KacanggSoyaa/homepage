// Music.jsx — the "now playing" page on the /music route.
//
// The audio is served from /audio, so this page is a real player: the panel
// below drives the same engine as the persistent dock, and every row of the
// tracklist is a play button.
//
// There is one page for the whole library, and the playlist it shows is the id
// in the URL: /music opens whichever playlist was loaded last, /music/focus
// opens Focus. Opening a playlist loads it in the player, because the panel here
// *is* the player — a tracklist for one playlist above a now-playing panel for
// another would be a lie about what the transport buttons do.

import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { usePlayer, formatTime } from '../player/PlayerContext.jsx'
import TrackArt from '../components/TrackArt.jsx'
import PlaylistSwitcher from '../components/PlaylistSwitcher.jsx'
import TrackSearch from '../components/TrackSearch.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import { ExternalLinkIcon, QueueIcon } from '../components/Icons.jsx'
import { NowPlayingBars, Scrubber, Transport } from '../components/PlayerControls.jsx'

const REPEAT_WORDS = {
  off: 'stops at the end',
  all: 'repeats the playlist',
  one: 'repeats this track',
}

// Below this many tracks a filter is clutter: there is nothing to search a list
// of five songs for, and an empty search box on screen invites a tap that cannot
// do anything. The tracklist itself still shows every row.
const SEARCH_MIN = 8

// Accents stripped and case lowered, so a search is spelling rather than
// keyboard: "cafe" finds "Café" and "bjork" finds "Björk". Track titles in this
// library carry accents, and nobody types them on purpose.
const fold = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')

export default function Music() {
  const { id } = useParams()
  const {
    playlists,
    playlist,
    activeId,
    track,
    index,
    isPlaying,
    error,
    currentTime,
    duration,
    repeat,
    shuffle,
    select,
    switchPlaylist,
  } = usePlayer()

  // An id in the URL wins over the remembered playlist, and it wins immediately
  // rather than after an effect: `shown` is what the page renders, so following
  // a link to /music/focus never paints Mood's tracklist first.
  const requested = playlists.find((entry) => entry.id === id) || null
  const shown = requested || playlist
  const tracks = shown?.tracks ?? []

  // Until the engine has caught up with the URL, `index` refers to the previously
  // loaded playlist, so the highlighted row is only meaningful when they agree.
  const isLoaded = shown?.id === activeId

  // The filter, held as the playlist id it was typed against as well as the text.
  // A query belongs to the list it was typed for: switching playlists drops it
  // rather than silently applying a term meant for another library to the new
  // one. Correcting that during render — the same way `shown` is settled above —
  // means there is no frame in which the new tracklist appears already filtered.
  const [search, setSearch] = useState({ playlistId: shown?.id ?? null, text: '' })
  const query = search.playlistId === (shown?.id ?? null) ? search.text : ''
  const setQuery = (text) => setSearch({ playlistId: shown?.id ?? null, text })

  // Whitespace-separated words, so "afgan jodoh" narrows on both at once rather
  // than looking for that exact string in that exact order. Every word has to
  // match, against either the title or the artist.
  const terms = useMemo(
    () => fold(query).split(/\s+/).filter(Boolean),
    [query],
  )

  // "title artist" per track, folded once per playlist rather than once per
  // keystroke — a 126-track list would otherwise re-normalise every title on the
  // page with each character typed.
  const haystacks = useMemo(
    () => tracks.map((entry) => `${fold(entry.title)} ${fold(entry.artist)}`),
    [tracks],
  )

  // The rows on screen, each paired with the position it holds in the *full*
  // playlist. Playback is addressed by index, so a filtered list has to remember
  // where a track actually sits: tapping the first row on screen must play that
  // track, not whatever sits at position 0 behind the filter.
  const rows = useMemo(
    () =>
      tracks
        .map((entry, position) => ({ entry, position }))
        .filter(({ position }) => terms.every((term) => haystacks[position].includes(term))),
    [tracks, terms, haystacks],
  )

  // Browsing to another playlist must never interrupt what is playing. The URL
  // decides which tracklist is on screen; the player keeps whatever it has
  // loaded until something explicitly asks for a change — a row tap, the dock,
  // or the OS media keys.
  //
  // The one exception is arriving with nothing playing: there the URL picks what
  // to preload, so a shared /music/galau link opens Galau instead of whichever
  // playlist happened to be remembered. It never autoplays, and it is latched
  // with a ref so that pausing a moment later cannot retroactively swap the
  // loaded playlist out from under the dock.
  const adopted = useRef(false)
  useEffect(() => {
    if (adopted.current) return
    adopted.current = true
    if (!requested || requested.id === activeId || isPlaying) return
    switchPlaylist(requested.id, { play: false })
  }, [requested, activeId, isPlaying, switchPlaylist])

  // From sm up the card scrolls internally, so the row that is playing has to be
  // brought back into view as the playlist advances. Scrolling the container
  // directly (rather than node.scrollIntoView) keeps the page itself from
  // jumping — scrollIntoView would walk every scrollable ancestor, and the
  // tracklist is nested inside the page.
  //
  // Below sm the card does not scroll, so the two branches below both read as
  // no-ops and the page is left where the reader put it. That is deliberate:
  // row 60 of a 126-track list is usually far off screen, and yanking the page
  // down to it every time a track ends would be worse than the highlight being
  // missed. The fixed dock carries the current track instead, and says so out
  // loud via aria-live.
  const scrollerRef = useRef(null)
  const rowRefs = useRef(new Map())

  useEffect(() => {
    const scroller = scrollerRef.current
    // `index` belongs to the loaded playlist, so scrolling to that row only makes
    // sense while the list on screen is the loaded one. Browsing to another
    // playlist must not yank its list to an unrelated row.
    if (!isLoaded) return
    // Rows are keyed by their position in the full playlist, so a filtered list
    // still resolves this — and a track the filter has hidden resolves to
    // nothing, which reads correctly as "leave the list where the reader left
    // it" rather than scrolling to a row that is not on screen.
    const row = rowRefs.current.get(index)
    if (!scroller || !row) return
    const box = scroller.getBoundingClientRect()
    const line = row.getBoundingClientRect()
    const inset = 8
    if (line.top < box.top + inset) scroller.scrollTop -= box.top + inset - line.top
    else if (line.bottom > box.bottom - inset) scroller.scrollTop += line.bottom - box.bottom + inset
  }, [index, isLoaded])

  // Switching playlists swaps the rows but not the container, so the inner
  // scroll would survive into a list it has nothing to do with — leaving the new
  // playlist open at whatever row the old one happened to end on. Start it at its
  // own first row instead. Kept out of the effect above because that one follows
  // the playing track, which says nothing about which playlist is on screen.
  useEffect(() => {
    const scroller = scrollerRef.current
    if (scroller) scroller.scrollTop = 0
  }, [shown?.id])

  return (
    <section className="container-page py-16 sm:py-20">
      {/* Section heading with terminal-style "~/music" prompt */}
      <ScrollReveal className="text-center">
        <p className="prompt font-mono text-sm text-blue mb-2">music</p>
        <h1 className="text-3xl font-mono font-semibold mb-3 dark:text-glow-blue">
          What I'm listening to
        </h1>
        <p className="mx-auto text-ink-700 dark:text-paper-200/80 max-w-xl">
          Playlists I keep coming back to, hosted on this site rather than
          streamed from somewhere else. Shuffle one, loop it, scrub around — it
          is meant to be played.
        </p>
      </ScrollReveal>

      {/* An empty library is a valid state, not an error: the importer can
          write a manifest with no playlists, and there is no audio for the
          panel, the tracklist or the licence note to describe. Rather than
          render a player with an undefined track, the page says what is going
          on and how to fill it. */}
      {playlists.length === 0 ? (
        <ScrollReveal delay={80}>
          <div className="mt-10 glass rounded-lg border border-ink-200/15 dark:border-paper-50/10 px-6 py-10 sm:px-10 sm:py-14">
            <h2 className="font-mono text-lg font-semibold">nothing queued</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-paper-200/80 max-w-xl">
              The library is empty, so there is no player to show. Audio added
              later appears here automatically, with the full set of controls.
            </p>
            <p className="mt-4 font-mono text-xs text-ink-600 dark:text-paper-200/50">
              to add a playlist: make a folder in <span className="text-blue">public/audio</span>,
              drop audio in, and run <span className="text-blue">node scripts/import-audio.mjs</span>
            </p>
          </div>
        </ScrollReveal>
      ) : !track || tracks.length === 0 ? (
        /* The playlist exists and it is empty, which is a different situation
           from an empty library: the folder is there, the audio is not. The
           check is on `track` as well as on the visible list, because the panel
           above describes the loaded playlist and needs a track to describe. */
        <ScrollReveal delay={80}>
          <div className="mt-10 glass rounded-lg border border-ink-200/15 dark:border-paper-50/10 px-6 py-10 sm:px-10 sm:py-14">
            <h2 className="font-mono text-lg font-semibold">{shown.title} is empty</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-paper-200/80 max-w-xl">
              This playlist has no audio in it yet. Add a file to{' '}
              <span className="font-mono text-xs text-blue">
                public/audio/{shown.id}
              </span>{' '}
              and re-run the importer.
            </p>
          </div>
        </ScrollReveal>
      ) : (
        <>
      {/* Player panel, in the site's glass card so it matches the project and
          certificate cards. This is a view onto the shared engine, not a
          second player — the dock shows the same state. */}
      <ScrollReveal delay={120} y={32}>
        <div className="mt-10 glass rounded-lg border border-ink-200/15 dark:border-paper-50/10 overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-3 bg-ink-900/5 dark:bg-paper-50/5 border-b border-ink-200/10 dark:border-paper-50/10">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-blue/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-cyan/70" />
            <span className="ml-3 font-mono text-xs text-ink-600 dark:text-paper-200/60 truncate">
              {playlist.title.toLowerCase()}.m3u
            </span>
            <span className="ml-auto font-mono text-[11px] text-cyan shrink-0">
              {playlist.license}
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex items-center gap-4 sm:gap-6">
  <TrackArt
    art={track.art}
    src={track.cover}
    label={`Cover art for ${track.title}`}
    className="w-20 h-20 sm:w-24 sm:h-24"
  />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-blue">
                  now playing
                </p>
                <h2 className="font-mono text-lg sm:text-xl font-semibold truncate mt-0.5">
                  {track.title}
                </h2>
                <p className="font-mono text-xs text-ink-600 dark:text-paper-200/60 truncate">
                  {error ? <span className="text-blue">{error}</span> : track.artist}
                </p>
              </div>
            </div>

            {/* Seek bar, with the elapsed and total times tucked under each end
                of it the way a physical player's display sits under the dial. */}
            <div className="mt-6">
              <Scrubber />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-ink-600 dark:text-paper-200/50">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center">
              <Transport size="md" />
            </div>

            {/* Plain-language readout of the two mode toggles, since a "1" on
                the repeat icon is not self-explanatory. The count is the loaded
                playlist's: the transport buttons act on that one, not on
                whichever the URL names. */}
            <p className="mt-4 text-center font-mono text-[11px] text-ink-600 dark:text-paper-200/50">
              shuffle {shuffle ? 'on' : 'off'} · {REPEAT_WORDS[repeat]} ·{' '}
              {playlist.tracks.length} tracks
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Tracklist. Rows are buttons now: selecting one loads and plays it
          immediately, and the loaded row gets the blue treatment plus a
          running equaliser. */}
      <ScrollReveal delay={120}>
        <div className="mt-14 mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-mono text-lg font-semibold">tracklist</h2>
            <p className="font-mono text-xs text-ink-600 dark:text-paper-200/60 mt-1">
              {tracks.length} tracks · tap a row to play it
            </p>
          </div>

          {/* Credit for where the audio came from. Audio the site owner
              supplied has no upstream source, so the button is simply absent
              rather than rendered as a link with no href. */}
          {playlist.source && (
            <a
              href={playlist.source}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue text-ink-950 font-mono text-xs font-medium hover:bg-blue-light hover:shadow-lg hover:shadow-blue/25 transition-all"
            >
              source
              <ExternalLinkIcon width="13" height="13" />
            </a>
          )}
        </div>

        {/* The list lives in a card, and from sm up that card scrolls internally:
            capped so about a dozen rows are on screen and the rest are reached
            by scrolling inside the card rather than by pushing the page down.
            The cap is measured against the viewport so it stays a sensible
            height on a short laptop screen as well as a tall one, and it is
            measured in dvh rather than vh so the bottom of the list is never
            parked behind a mobile browser's toolbar.

            Below sm there is no cap and no inner scroll, deliberately. A capped
            scroll region on a phone is a scroll island: the finger lands inside
            the card, overscroll-contain stops the page behind it from moving,
            and scrolling past a 126-track list takes two separate gestures. It
            is also 70% of a short screen, so the card never fits alongside the
            player above it. Letting the list flow with the page removes both
            problems and is what a single-column list wants anyway; the internal
            scroll stays where it earns its keep, on the two-column grid. */}
        <div className="glass rounded-lg border border-ink-200/15 dark:border-paper-50/10 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-ink-900/5 dark:bg-paper-50/5 border-b border-ink-200/10 dark:border-paper-50/10">
            <QueueIcon width="15" height="15" className="text-blue shrink-0" />
            <span className="font-mono text-xs text-ink-600 dark:text-paper-200/60 truncate">
              {shown.title.toLowerCase()}.m3u
            </span>
            {/* How many rows are actually below this header, which stops being
                the playlist length the moment a filter is in play. role=status
                so the count is announced as it changes — for a screen reader the
                rows themselves are the only other sign that the list moved. */}
            <span
              role="status"
              className="ml-auto font-mono text-[11px] text-ink-600 dark:text-paper-200/50 shrink-0"
            >
              {terms.length ? `${rows.length} of ${tracks.length}` : `${tracks.length} tracks`}
            </span>
          </div>

          {/* The playlist picker, inside the card whose rows it decides. It
              renders nothing until there is a second playlist to pick between,
              so a one-playlist library shows no chrome at all — which is also
              why the row's own border and padding are passed to it as its
              className, rather than wrapped in a div that would be left behind
              as an empty divider.

              The highlight follows the playlist on screen rather than the one
              loaded in the player, so browsing here never claims that the
              transport buttons are about to act on a list they are not. */}
          <PlaylistSwitcher
            className="px-4 py-3 border-b border-ink-200/10 dark:border-paper-50/10"
            viewingId={shown?.id}
          />

          {/* The filter, inside the card it filters and above the scroll region,
              so it stays put while the rows move underneath it. */}
          {tracks.length >= SEARCH_MIN && (
            <div className="px-3 py-3 border-b border-ink-200/10 dark:border-paper-50/10">
              <TrackSearch value={query} onChange={setQuery} />
            </div>
          )}

          <div
            ref={scrollerRef}
            className="p-2 sm:max-h-[40dvh] sm:overflow-y-auto sm:overscroll-contain sm:feed-scroll"
          >
            {/* Two columns from sm up; a single column of a dozen rows would
                otherwise make for a very long, very empty scroll. */}
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-0.5">
              {rows.map(({ entry, position }) => {
                // Gated on the engine having caught up with the URL, so the
                // highlight never lands on row 2 of a list it isn't playing yet.
                // Note it is `position`, not the row's place in the filtered
                // view, so a track stays highlighted at its real track number
                // while a filter is narrowing the list around it.
                const isCurrent = isLoaded && position === index
                return (
                  <li key={entry.id}>
                    <button
                      ref={(node) => {
                        if (node) rowRefs.current.set(position, node)
                        else rowRefs.current.delete(position)
                      }}
                      type="button"
                      onClick={() => select(shown.id, position)}
                      aria-current={isCurrent ? 'true' : undefined}
                      aria-label={`${isCurrent && isPlaying ? 'Pause' : 'Play'} ${entry.title}`}
                      className={`group w-full text-left flex items-center gap-3 px-3 py-2 rounded-md border transition-colors ${
                        isCurrent
                          ? 'border-blue/40 bg-blue/5'
                          : 'border-transparent hover:border-blue/30 hover:bg-ink-900/5 dark:hover:bg-paper-50/5'
                      }`}
                    >
                      {/* Position number, swapped for the equaliser on the row
                          that is currently loaded. */}
                      <span className="w-6 flex justify-end shrink-0">
                        {isCurrent ? (
                          <NowPlayingBars paused={!isPlaying} className="text-blue" />
                        ) : (
                          <span className="font-mono text-xs text-ink-600 dark:text-paper-200/40 tabular-nums">
                            {entry.id}
                          </span>
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        {/* Titles run to 60 characters, which is two lines on a
                            phone and one truncated line from sm up. clamp rather
                            than truncate at both ends: the card is full width on
                            a single column, so wrapping uses space that is
                            already there instead of clipping the title.

                            No `block` here on purpose. line-clamp-2 supplies its
                            own block-level display (-webkit-box) and that is
                            what -webkit-line-clamp needs; adding `block` back
                            would be emitted later in the sheet and win, leaving
                            the clamp inert. */}
                        <span
                          className={`font-mono text-sm line-clamp-2 sm:line-clamp-1 transition-colors ${
                            isCurrent
                              ? 'text-blue'
                              : 'text-ink-900 dark:text-paper-50 group-hover:text-blue'
                          }`}
                        >
                          {entry.title}
                        </span>
                        <span className="block font-mono text-[11px] text-ink-600 dark:text-paper-200/60 truncate">
                          {entry.artist}
                        </span>
                      </span>

                      {/* Runtime of the re-encoded excerpt, not the full original. */}
                      <span className="font-mono text-xs text-ink-600 dark:text-paper-200/40 tabular-nums shrink-0">
                        {formatTime(entry.duration)}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* No rows left is not the same thing as an empty playlist: the
                playlist is there, the filter is what ruled all of it out, so it
                says which term did the ruling and where to undo it. */}
            {rows.length === 0 && (
              <p className="px-3 py-8 text-center font-mono text-xs text-ink-600 dark:text-paper-200/60">
                no track in {shown.title} matches{' '}
                <span className="text-blue">'{query.trim()}'</span>
              </p>
            )}
          </div>
        </div>
      </ScrollReveal>

      {/* Where the audio comes from and what may be done with it. The wording
          follows the playlist's own metadata: a licence is only claimed when one
          is set in src/data/playlist.js, so audio the site owner owns never gets
          described with a public-domain grant that does not apply to it. */}
      <ScrollReveal delay={160}>
        <div className="mt-14 border-l-2 border-blue/40 pl-4">
          <h2 className="font-mono text-sm font-semibold text-blue">source &amp; licence</h2>
          {shown.license ? (
            <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-paper-200/80 max-w-2xl">
              Every track in <strong>{shown.title}</strong> is by {shown.artist},
              released under{' '}
              {shown.licenseUrl ? (
                <a
                  href={shown.licenseUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-blue hover:text-blue-light underline underline-offset-2"
                >
                  {shown.license}
                </a>
              ) : (
                <span>{shown.license}</span>
              )}
              , so the files are served straight from this site with no account,
              no subscription, and no preview cut-offs.
            </p>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-paper-200/80 max-w-2xl">
              <strong>{shown.title}</strong> by me, hosted here so
              the player keeps real shuffle, loop, seek and volume controls. The
              audio is served for personal listening; it is not offered for
              redistribution, and the files stay the property of whoever made
              them.
            </p>
          )}
        </div>
      </ScrollReveal>
        </>
      )}
    </section>
  )
}
