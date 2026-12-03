# Graph Report - homepage-main  (2026-12-03)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 254 nodes · 500 edges · 11 communities (10 shown, 1 thin omitted)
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
- playlist.js
- Contact.jsx
- interface
- gphoto-link.mjs
- opencode.json

## God Nodes (most connected - your core abstractions)
1. `Music()` - 15 edges
2. `react` - 15 edges
3. `Transport()` - 14 edges
4. `usePlayer()` - 13 edges
5. `react-router-dom` - 13 edges
6. `App()` - 12 edges
7. `PlayerDock()` - 11 edges
8. `PlayerSheet()` - 11 edges
9. `ScrollReveal()` - 11 edges
10. `Scrubber()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `PlayerDock()`  [EXTRACTED]
  src/App.jsx → src/features/player/PlayerDock.jsx
- `App()` --calls--> `Music()`  [EXTRACTED]
  src/App.jsx → src/pages/Music.jsx
- `Music()` --calls--> `ExternalLinkIcon()`  [EXTRACTED]
  src/pages/Music.jsx → src/components/Icons.jsx
- `Music()` --calls--> `ScrollReveal()`  [EXTRACTED]
  src/pages/Music.jsx → src/components/ScrollReveal.jsx
- `App()` --calls--> `Footer()`  [EXTRACTED]
  src/App.jsx → src/components/Footer.jsx

## Import Cycles
- None detected.

## Communities (11 total, 1 thin omitted)

### Community 0 - "import-audio.mjs"
Cohesion: 0.05
Nodes (32): args, DEFAULT_DIR, deleteSource, __dirname, files, findHeicFiles(), flags, formatFlag (+24 more)

### Community 1 - "Icons.jsx"
Cohesion: 0.14
Nodes (37): react, ChevronDownIcon(), CloseIcon(), NextIcon(), PauseIcon(), PlayIcon(), PrevIcon(), QueueIcon() (+29 more)

### Community 2 - "package.json"
Cohesion: 0.08
Nodes (32): dependencies, @emailjs/browser@^4.4.1, react@^19.2.8, react-dom@^19.2.8, react-router-dom@^7.18.3, devDependencies, ffmpeg-static@^5.3.0, heic-convert@^2.1.0 (+24 more)

### Community 3 - "App.jsx"
Cohesion: 0.10
Nodes (25): react-router-dom, App(), backgroundStars, pageOf(), MoonIcon(), SunIcon(), Navbar(), pageLinks (+17 more)

### Community 4 - "deploy.yml"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 5 - "main.jsx"
Cohesion: 0.15
Nodes (12): AchievementCard(), CertificateCard(), AwardIcon(), ExternalLinkIcon(), TrophyIcon(), ScrollReveal(), achievements, certificates (+4 more)

### Community 6 - "playlist.js"
Cohesion: 0.23
Nodes (7): AUDIO_BASE, audioUrl(), library, byId, humanize(), playlistMeta, playlists

### Community 7 - "Contact.jsx"
Cohesion: 0.64
Nodes (6): Footer(), GithubIcon(), InstagramIcon(), LinkedinIcon(), MailIcon(), Contact()

### Community 8 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 9 - "gphoto-link.mjs"
Cohesion: 0.33
Nodes (5): args, links, seen, sizeFlag, url

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sharp` connect `package.json` to `import-audio.mjs`?**
  _High betweenness centrality (0.230) - this node is a cross-community bridge._
- **Should `import-audio.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.048484848484848485 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Icons.jsx` to `package.json`, `App.jsx`, `main.jsx`, `Contact.jsx`?**
  _High betweenness centrality (0.207) - this node is a cross-community bridge._
- **Should `Icons.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14202898550724638 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `App.jsx` to `Icons.jsx`, `package.json`, `main.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09815078236130868 - nodes in this community are weakly interconnected._