# Graph Report - donatex  (2026-09-01)

## Corpus Check
- Corpus is ~3,270 words - fits in a single context window. You may not need a graph.

## Summary
- 107 nodes · 147 edges · 9 communities (6 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6

## God Nodes (most connected - your core abstractions)
1. `DonatexSignalRClient` - 19 edges
2. `compilerOptions` - 7 edges
3. `permissions` - 6 edges
4. `PLATFORM` - 4 edges
5. `pushDonation()` - 4 edges
6. `scripts` - 3 edges
7. `RegenerateConfig()` - 3 edges
8. `notifyConnectionStatus()` - 3 edges
9. `exclude` - 3 edges
10. `esbuild` - 2 edges

## Surprising Connections (you probably didn't know these)
- `onConnectionState()` --calls--> `notifyConnectionStatus()`  [EXTRACTED]
  src/config.ts → src/status-notify.ts

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (20): app_version, author, description, en, ru, uk, icon, id (+12 more)

### Community 2 - "Community 2"
Cohesion: 0.13
Nodes (14): description, devDependencies, esbuild, @rocketman-streamkit/types, typescript, esbuild, name, private (+6 more)

### Community 3 - "Community 3"
Cohesion: 0.13
Nodes (14): dist, ES2020, node_modules, @rocketman-streamkit/types/addon.d.ts, ./src/**/*.ts, compilerOptions, lib, noEmit (+6 more)

### Community 4 - "Community 4"
Cohesion: 0.21
Nodes (12): CONNECTION_TIMEOUT_MS, DONATEX_SIGNALR_BASE, HANDSHAKE_TIMEOUT_MS, PING_INTERVAL_MS, RECONNECT_DELAY_MS, DonatexDonation, pushDonation(), userId() (+4 more)

### Community 5 - "Community 5"
Cohesion: 0.19
Nodes (9): onConnectionState(), socketClient, PLATFORM, ConnectionState, ConnectionNotifyState, notifyConnectionStatus(), PLATFORM_NAME, DONATEX_CURRENCY_OPTIONS (+1 more)

### Community 6 - "Community 6"
Cohesion: 0.40
Nodes (4): dist, manifest, root, src

## Knowledge Gaps
- **48 isolated node(s):** `id`, `en`, `ru`, `uk`, `en` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 55 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DonatexSignalRClient` connect `Community 1` to `Community 4`, `Community 5`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `id`, `en`, `ru` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._