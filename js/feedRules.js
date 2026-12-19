// Step 2 of ranking: turn the points order into the final feed.
//
// Pure points order tends to stack one category at the top and hide small
// creators forever. Two rules run after scoring to fix that:
//   1. Category spread: at most 2 streams of one category in any 5 slots in a row.
//   2. Small creator slot: if no small creator is in the first 3 slots,
//      the best-scoring small creator gets slot 4.
//
// The feed is built one slot at a time. For each slot we take the
// highest-scoring stream that does not break a rule.

export const DEFAULT_RULES = { categorySpread: true, smallCreatorSlot: true };
export const NO_RULES = { categorySpread: false, smallCreatorSlot: false };

export const CATEGORY_WINDOW = 5;
export const CATEGORY_MAX_IN_WINDOW = 2;
export const SMALL_CREATOR_MAX_VIEWERS = 100;
export const SMALL_CREATOR_POSITION = 4;

export function isSmallCreator(entry) {
  return entry.stream.viewers < SMALL_CREATOR_MAX_VIEWERS;
}

// True if adding this entry next keeps its category within the limit
// for the window made of the last 4 placed streams plus this one.
function fitsCategoryWindow(entry, feed) {
  const recent = feed.slice(-(CATEGORY_WINDOW - 1));
  const sameCategory = recent.filter((placed) => placed.stream.category === entry.stream.category);
  return sameCategory.length < CATEGORY_MAX_IN_WINDOW;
}

// Index of the best small creator to use for the guaranteed slot, or -1.
// Prefers one that also respects the category rule, if that rule is on.
function findSmallCreator(remaining, feed, rules) {
  if (rules.categorySpread) {
    const fitting = remaining.findIndex((e) => isSmallCreator(e) && fitsCategoryWindow(e, feed));
    if (fitting !== -1) return fitting;
  }
  return remaining.findIndex(isSmallCreator);
}

// scoredEntries must already be sorted best first (see scoreAll).
export function buildFeed(scoredEntries, rules) {
  // Copy entries so building with different rules never shares notes.
  const remaining = scoredEntries.map((entry) => ({ ...entry, ruleNote: '' }));
  const feed = [];

  while (remaining.length > 0) {
    const position = feed.length + 1;
    let pickIndex = -1;

    // Rule 2: the guaranteed small creator slot.
    const needsSmallCreator = !feed.some(isSmallCreator);
    if (rules.smallCreatorSlot && position === SMALL_CREATOR_POSITION && needsSmallCreator) {
      pickIndex = findSmallCreator(remaining, feed, rules);
      if (pickIndex > 0) {
        remaining[pickIndex].ruleNote = `Moved up into the small creator slot (#${SMALL_CREATOR_POSITION})`;
      }
    }

    // Rule 1: skip streams whose category already fills this window.
    if (pickIndex === -1 && rules.categorySpread) {
      pickIndex = remaining.findIndex((entry) => fitsCategoryWindow(entry, feed));
      for (let i = 0; i < pickIndex; i++) {
        if (!remaining[i].ruleNote) {
          remaining[i].ruleNote = `Moved down: too much ${remaining[i].stream.category} just above`;
        }
      }
    }

    // No rule applies (or nothing fits): take the best remaining stream.
    if (pickIndex === -1) pickIndex = 0;

    const [picked] = remaining.splice(pickIndex, 1);
    feed.push(picked);
  }

  return feed;
}

// How many slots hold a different stream in feed A than in feed B.
export function countChangedSlots(feedA, feedB) {
  let changed = 0;
  feedA.forEach((entry, index) => {
    if (entry.stream.id !== feedB[index].stream.id) changed++;
  });
  return changed;
}
