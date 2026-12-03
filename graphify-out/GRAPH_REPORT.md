# Graph Report - homepage-main  (2026-12-03)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 254 nodes · 500 edges · 11 communities (10 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `779d2fbc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10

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
  src/App.jsx → src/components/PlayerDock.jsx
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

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (32): args, DEFAULT_DIR, deleteSource, __dirname, files, findHeicFiles(), flags, formatFlag (+24 more)

### Community 1 - "Community 1"
Cohesion: 0.16
Nodes (35): react, react-router-dom, ChevronDownIcon(), CloseIcon(), NextIcon(), PauseIcon(), PlayIcon(), PrevIcon() (+27 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (32): dependencies, @emailjs/browser@^4.4.1, react@^19.2.8, react-dom@^19.2.8, react-router-dom@^7.18.3, devDependencies, ffmpeg-static@^5.3.0, heic-convert@^2.1.0 (+24 more)

### Community 3 - "Community 3"
Cohesion: 0.11
Nodes (20): App(), backgroundStars, pageOf(), MoonIcon(), SunIcon(), Navbar(), pageLinks, clamp() (+12 more)

### Community 4 - "Community 4"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 5 - "Community 5"
Cohesion: 0.15
Nodes (12): AchievementCard(), CertificateCard(), AwardIcon(), ExternalLinkIcon(), TrophyIcon(), ScrollReveal(), achievements, certificates (+4 more)

### Community 6 - "Community 6"
Cohesion: 0.15
Nodes (14): AUDIO_BASE, audioUrl(), library, byId, getPlaylist(), humanize(), playlistMeta, playlists (+6 more)

### Community 7 - "Community 7"
Cohesion: 0.64
Nodes (6): Footer(), GithubIcon(), InstagramIcon(), LinkedinIcon(), MailIcon(), Contact()

### Community 8 - "Community 8"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 9 - "Community 9"
Cohesion: 0.33
Nodes (5): args, links, seen, sizeFlag, url

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sharp` connect `Community 2` to `Community 0`?**
  _High betweenness centrality (0.230) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.048484848484848485 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 2`, `Community 3`, `Community 5`, `Community 6`, `Community 7`?**
  _High betweenness centrality (0.207) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `Community 1` to `Community 2`, `Community 3`, `Community 5`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.11174242424242424 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._