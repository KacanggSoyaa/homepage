// Icons.jsx — SVG icon components used throughout the site (social links, UI).
// All icons accept spread props (width, height, className, etc.) for customization,
// so they can be resized/recolored per usage.

// GitHub logo — filled path, default 20x20
export const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...props}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
)

// LinkedIn logo — filled path, default 20x20
export const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
  </svg>
)

// Email / envelope icon — stroke-based, default 20x20
export const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20" {...props}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </svg>
)

// External link arrow icon — stroke-based, default 16x16
export const ExternalLinkIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" {...props}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
)

// Sun icon — used in the theme toggle when dark mode is active, default 18x18
export const SunIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18" {...props}>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
  </svg>
)

// Moon icon — used in the theme toggle when light mode is active, default 18x18
export const MoonIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <path d="M20.7 14.6A8.7 8.7 0 0 1 9.4 3.3a.7.7 0 0 0-.9-.9A10.1 10.1 0 1 0 21.6 15.5a.7.7 0 0 0-.9-.9Z" />
  </svg>
)

// Instagram logo — filled path, default 20x20
export const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...props}>
    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.897 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.897-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.645-1.44-1.44 0-.795.646-1.439 1.44-1.439.793-.001 1.44.644 1.44 1.439z" />
  </svg>
)

// Award / medal icon — used on certificate cards, stroke-based, default 28x28
export const AwardIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="28" height="28" {...props}>
    <circle cx="12" cy="8" r="5.5" />
    <path d="M8.5 13 6.5 21l5.5-2.5L17.5 21l-2-8" />
  </svg>
)

// Laurel branch — the honors badge uses two branches, one mirrored.
export const LaurelIcon = (props) => (
  <svg
    viewBox="0 0 32 72"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="22"
    height="50"
    {...props}
  >
    <path d="M24 69c-9-9-13-21-12-33C13 24 18 13 27 4" />
    <path d="M14 35C9.5 34 6.5 31 5 26c4.8.2 8 3 9 9Z" fill="currentColor" fillOpacity=".16" />
    <path d="M16 48c-4.5-1-7.5-4-9-9 4.8.2 8 3 9 9Z" fill="currentColor" fillOpacity=".16" />
    <path d="M20 23c-1-4.7 0-8.7 3-12 2.2 4 1.8 8-1 12Z" fill="currentColor" fillOpacity=".16" />
    <path d="M18.5 60c-3.5-3-5.5-6.5-6-10.5 4.4 1.5 6.7 5 7.5 10.5Z" fill="currentColor" fillOpacity=".16" />
  </svg>
)

// Trophy icon — used on achievement cards, stroke-based, default 28x28
export const TrophyIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="28" height="28" {...props}>
    <path d="M8 21h8M12 17v4M6 3h12v4a6 6 0 0 1-12 0V3ZM6 5H3v1a3 3 0 0 0 3 3M18 5h3v1a3 3 0 0 1-3 3" />
  </svg>
)

// ---- Player transport icons ----
// The play/pause pair is solid-filled so it reads as the primary control at
// dock size; the surrounding transport icons stay stroked and inherit colour
// from the button they sit in.

// Play triangle — solid, default 18x18
export const PlayIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <path d="M7.5 4.6a1 1 0 0 1 1.52-.85l9 6.4a1 1 0 0 1 0 1.7l-9 6.4A1 1 0 0 1 7.5 17.4Z" />
  </svg>
)

// Pause bars — solid, default 18x18
export const PauseIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <rect x="6" y="4.5" width="4" height="15" rx="1.2" />
    <rect x="14" y="4.5" width="4" height="15" rx="1.2" />
  </svg>
)

// Previous track — outlined triangle with a bar on the left, default 18x18
export const PrevIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="M18.5 5.4a1 1 0 0 1 1.53.85v11.5a1 1 0 0 1-1.53.85l-8-5.75a1 1 0 0 1 0-1.7Z" />
    <path d="M6 5v14" fill="none" />
  </svg>
)

// Next track — outlined triangle with a bar on the right, default 18x18
export const NextIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="M5.5 5.4a1 1 0 0 0-1.53.85v11.5a1 1 0 0 0 1.53.85l8-5.75a1 1 0 0 0 0-1.7Z" />
    <path d="M18 5v14" fill="none" />
  </svg>
)

// Shuffle — two crossing arrows, default 18x18
export const ShuffleIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="M16.5 3.5 20 7l-3.5 3.5" />
    <path d="M16.5 13.5 20 17l-3.5 3.5" />
    <path d="M20 7h-3.6a4 4 0 0 0-3.1 1.5l-4.6 6a4 4 0 0 1-3.1 1.5H4" />
    <path d="M20 17h-3.6a4 4 0 0 1-3.1-1.5l-.8-1" />
    <path d="M4 7h1.6a4 4 0 0 1 3.1 1.5l.8 1" />
  </svg>
)

// Repeat — looping arrows around the track; `once` swaps in a "1" to mark
// repeat-one, default 18x18
export const RepeatIcon = ({ once = false, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="m17 2.5 3.5 3.5L17 9.5" />
    <path d="M3.5 12.5V11a4 4 0 0 1 4-4h13" />
    <path d="m7 21.5-3.5-3.5L7 14.5" />
    <path d="M20.5 11.5V13a4 4 0 0 1-4 4h-13" />
    {once && <path d="M11.2 9.6h1.1v4.4" strokeWidth="1.9" />}
  </svg>
)

// Volume — speaker with two waves, default 18x18
export const VolumeIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5Z" />
    <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
    <path d="M18.4 6.3a8 8 0 0 1 0 11.4" />
  </svg>
)

// Volume muted — speaker with a slash, default 18x18
export const VolumeMuteIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5Z" />
    <path d="m16 9.5 5 5" />
    <path d="m21 9.5-5 5" />
  </svg>
)

// Queue / list icon — links the dock to the full tracklist, default 18x18
export const QueueIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="M4 6h11" />
    <path d="M4 12h11" />
    <path d="M4 18h7" />
    <path d="M17.5 10.5v7.2" />
    <circle cx="15.8" cy="18.2" r="1.7" />
  </svg>
)

// Chevron down — collapses the expanded now-playing sheet back into the dock,
// default 18x18
export const ChevronDownIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="m5.5 9 6.5 6.5L18.5 9" />
  </svg>
)

// Search — magnifier on the tracklist filter, default 18x18
export const SearchIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <circle cx="11" cy="11" r="6.5" />
    <path d="m15.8 15.8 4.7 4.7" />
  </svg>
)

// Close — an x, for clearing the tracklist filter, default 18x18
export const CloseIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    {...props}
  >
    <path d="m6.5 6.5 11 11M17.5 6.5l-11 11" />
  </svg>
)

