# Graph Report - homepage-main  (2026-12-03)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 126 nodes · 332 edges · 6 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `503957a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- import-audio.mjs
- Icons.jsx
- package.json
- App.jsx
- deploy.yml
- main.jsx

## God Nodes (most connected - your core abstractions)
1. `Music()` - 15 edges
2. `Transport()` - 14 edges
3. `usePlayer()` - 13 edges
4. `App()` - 12 edges
5. `ScrollReveal()` - 11 edges
6. `PlayerDock()` - 11 edges
7. `PlayerSheet()` - 11 edges
8. `Scrubber()` - 10 edges
9. `ExternalLinkIcon()` - 9 edges
10. `QueueIcon()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Music()` --calls--> `ExternalLinkIcon()`  [EXTRACTED]
  src/features/music/Music.jsx → src/components/Icons.jsx
- `ProjectDetail()` --calls--> `ExternalLinkIcon()`  [EXTRACTED]
  src/features/portfolio/ProjectDetail.jsx → src/components/Icons.jsx
- `Contact()` --calls--> `ScrollReveal()`  [EXTRACTED]
  src/features/contact/Contact.jsx → src/components/ScrollReveal.jsx
- `Music()` --calls--> `ScrollReveal()`  [EXTRACTED]
  src/features/music/Music.jsx → src/components/ScrollReveal.jsx
- `App()` --calls--> `About()`  [EXTRACTED]
  src/App.jsx → src/features/about/About.jsx

## Import Cycles
- None detected.

## Communities (6 total, 0 thin omitted)

### Community 0 - "import-audio.mjs"
Cohesion: 0.12
Nodes (15): AwardIcon(), ExternalLinkIcon(), TrophyIcon(), ScrollReveal(), achievements, certificates, skillGroups, About() (+7 more)

### Community 1 - "Icons.jsx"
Cohesion: 0.14
Nodes (17): App(), backgroundStars, pageOf(), MoonIcon(), SunIcon(), Navbar(), pageLinks, clamp() (+9 more)

### Community 2 - "package.json"
Cohesion: 0.25
Nodes (19): ChevronDownIcon(), QueueIcon(), fold(), Music(), REPEAT_WORDS, formatTime(), usePlayer(), NowPlayingBars() (+11 more)

### Community 3 - "App.jsx"
Cohesion: 0.15
Nodes (14): AUDIO_BASE, audioUrl(), library, byId, getPlaylist(), humanize(), playlistMeta, playlists (+6 more)

### Community 4 - "deploy.yml"
Cohesion: 0.25
Nodes (14): CloseIcon(), NextIcon(), PauseIcon(), PlayIcon(), PrevIcon(), RepeatIcon(), SearchIcon(), ShuffleIcon() (+6 more)

### Community 5 - "main.jsx"
Cohesion: 0.64
Nodes (6): Footer(), GithubIcon(), InstagramIcon(), LinkedinIcon(), MailIcon(), Contact()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ScrollReveal()` connect `import-audio.mjs` to `package.json`, `main.jsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `import-audio.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11724137931034483 - nodes in this community are weakly interconnected._
- **Why does `Music()` connect `package.json` to `import-audio.mjs`, `Icons.jsx`, `deploy.yml`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Icons.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14245014245014245 - nodes in this community are weakly interconnected._
- **Why does `App()` connect `Icons.jsx` to `import-audio.mjs`, `package.json`, `App.jsx`, `main.jsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._