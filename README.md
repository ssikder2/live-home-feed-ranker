# Front Row

A browser playground that ranks a live streaming home feed for a sample viewer.
You change the ranking rules, step the clock forward as streams go live, end or
gain viewers, and watch the feed reorder. Each stream shows a short reason for
its position, and an **Explain** drop-down shows the points behind it.

Live demo: https://ssikder2.github.io/live-home-feed-ranker/

Inspired by problems in live streaming discovery. All channels, viewers and
numbers are made up.

## What you can do

- **Pick a viewer.** There are three sample viewers: a speedrun fan, a cozy games and cooking viewer, and a new user who follows nobody.
- **Move the scoring sliders.** These set how many points each signal is worth.
- **Toggle the feed rules.** These are the category spread and the small creator slot. The summary line counts how many slots the rules changed compared with ranking by points alone.
- **Tick the clock** one minute at a time, or use auto-play. Streams start and end, viewer counts change, and arrows show which streams moved up (▲), moved down (▼) or are new.

## How it works

```
data.js ──► clock.js ──► scoring.js ──► feedRules.js ──► view.js
 streams     who is live    points per     final order      cards, arrows,
 viewers     at minute N,   stream for     one slot at      explain panel
             viewer counts  this viewer    a time
                         ▲
                     main.js (state, controls, auto-play)
```

**1. Clock (`js/clock.js`).** Each stream has a scripted start and end minute
and a fixed viewer change per minute. Nothing is random, so the same minute
always gives the same feed. That makes the results easy to reason about and to
reproduce.

**2. Scoring (`js/scoring.js`).** Each live stream earns points from four signals:

| Signal            | Points earned                                                        |
|-------------------|----------------------------------------------------------------------|
| Followed channel  | the full weight if the viewer follows the channel                    |
| Favorite category | the full weight if the category is one of their favorites            |
| Audience size     | 0% / 40% / 70% / 100% of the weight for under 100 / under 1k / under 10k / 10k+ viewers |
| Freshness         | 100% of the weight if live 10 min or less, 50% if 30 min or less, else 0 |

The streams are then sorted by total points. Ties go to the bigger audience,
then to the channel name.

**3. Feed rules (`js/feedRules.js`).** Ranking by points alone tends to stack
one category at the top and never shows small creators. The feed is
built one slot at a time, and each slot takes the highest-scoring stream that
doesn't break these rules:

- *Category spread*: no more than 2 streams of one category in any 5 slots in a row.
- *Small creator slot*: if none of the first 3 slots holds a stream with under
  100 viewers, slot 4 goes to the best-scoring small creator.

When a rule moves a stream, that stream gets a note ("Moved down: too much
Speedrunning just above" or "Moved up into the small creator slot"). The note
appears as its reason.

**4. View (`js/view.js`).** This file draws the cards and works out the
movement arrows by comparing each stream's position with its position in the
previous render.

## How to run it

Open the live demo, or serve the folder locally:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

Opening `index.html` straight from disk works in some browsers. Chrome blocks
ES modules on `file://` pages, so in Chrome you need a local server. There is no build step and nothing to install, and the page makes no
network requests.

## Design decisions and tradeoffs

- **Hand-set weights instead of a learned model.** You can read and explain every number. The tradeoff is that real feeds learn these values from engagement data.
- **Greedy, slot-by-slot rules.** This is simple and predictable, and it's easy to say why something moved. It doesn't find the best possible arrangement overall, and when a rule can't be met (say, only one category is live) it falls back to points order.
- **Buckets instead of raw viewer counts.** Without buckets, a 40,000-viewer stream would beat everything else. Buckets cap how much audience size can count.
- **Scripted clock.** Results are reproducible and demos are easy, but the clock doesn't model real viewer behaviour.
- **Full re-render on every change.** With around 40 streams this is fast and keeps the code simple. A long feed would need smarter updates.

## What I'd do next

- Let viewers "watch" a stream so that their preferences change over time.
- Add a rotating set of small creators, so the same one doesn't get slot 4 every time.
- Show a side-by-side diff of feeds with and without the rules.
- Add small unit tests for `scoring.js` and `feedRules.js`.

## Built with Claude Code

This project was built by Shams Sikder with Claude Code (AI-assisted). The
code is kept small and plain on purpose so each file can be read top to bottom.
