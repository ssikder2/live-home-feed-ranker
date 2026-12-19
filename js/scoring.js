// Step 1 of ranking: give every live stream a points total for one viewer.
//
// A stream earns points from four signals. Each signal has a weight (set by
// the sliders), and the stream earns all, some or none of that weight:
//   followed channel   -> all of it if the viewer follows the channel
//   favorite category  -> all of it if the category is one of their favorites
//   audience size      -> a share of it based on the viewer count bucket
//   freshness          -> a share of it based on minutes since going live

export const DEFAULT_WEIGHTS = { followed: 40, category: 25, audience: 20, freshness: 15 };

// Viewer count buckets, smallest first. "share" is the percent of the
// audience weight a stream in that bucket earns.
const AUDIENCE_BUCKETS = [
  { name: 'tiny', below: 100, share: 0 },
  { name: 'small', below: 1000, share: 40 },
  { name: 'medium', below: 10000, share: 70 },
  { name: 'large', below: Infinity, share: 100 },
];

export function audienceBucket(viewers) {
  return AUDIENCE_BUCKETS.find((bucket) => viewers < bucket.below);
}

// Percent of the freshness weight earned: brand new streams get it all.
export function freshnessShare(minutesLive) {
  if (minutesLive <= 10) return 100;
  if (minutesLive <= 30) return 50;
  return 0;
}

function percentOf(weight, share) {
  return Math.round((weight * share) / 100);
}

// Score one stream. Returns the parts so the UI can explain the total.
export function scoreStream(stream, viewer, weights) {
  const follows = viewer.follows.includes(stream.channel);
  const likesCategory = viewer.favoriteCategories.includes(stream.category);
  const bucket = audienceBucket(stream.viewers);
  const freshShare = freshnessShare(stream.minutesLive);

  const parts = [
    {
      label: 'Followed channel',
      detail: follows ? 'You follow this channel' : 'Not followed',
      points: follows ? weights.followed : 0,
      reason: 'You follow this channel',
    },
    {
      label: 'Favorite category',
      detail: likesCategory ? `${stream.category} is a favorite` : `${stream.category} is not a favorite`,
      points: likesCategory ? weights.category : 0,
      reason: `You like ${stream.category}`,
    },
    {
      label: 'Audience size',
      detail: `${bucket.name} audience: ${bucket.share}% of ${weights.audience}`,
      points: percentOf(weights.audience, bucket.share),
      reason: 'Lots of people are watching',
    },
    {
      label: 'Freshness',
      detail: `Live ${stream.minutesLive} min: ${freshShare}% of ${weights.freshness}`,
      points: percentOf(weights.freshness, freshShare),
      reason: 'Just went live',
    },
  ];

  const total = parts.reduce((sum, part) => sum + part.points, 0);
  return { stream, parts, total, ruleNote: '' };
}

// Highest total first. Ties go to the bigger audience, then to the name.
function compareEntries(a, b) {
  if (b.total !== a.total) return b.total - a.total;
  if (b.stream.viewers !== a.stream.viewers) return b.stream.viewers - a.stream.viewers;
  return a.stream.channel.localeCompare(b.stream.channel);
}

export function scoreAll(liveStreams, viewer, weights) {
  return liveStreams.map((stream) => scoreStream(stream, viewer, weights)).sort(compareEntries);
}

// One short sentence for why a stream sits where it does.
// A feed rule note wins; otherwise use the part that gave the most points.
export function mainReason(entry) {
  if (entry.ruleNote) return entry.ruleNote;
  const best = entry.parts.reduce((top, part) => (part.points > top.points ? part : top));
  if (best.points === 0) return 'No strong signal for this viewer';
  return best.reason;
}
