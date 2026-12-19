// Drawing the feed and the event log. No ranking logic lives here.

import { mainReason } from './scoring.js';
import { isSmallCreator } from './feedRules.js';

// Small helper: create an element with an optional class and text.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// 12400 -> "12.4k", 950 -> "950"
export function formatViewers(count) {
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace('.0', '')}k`;
  return String(count);
}

// Compare this position with the last one shown for the same stream.
function movement(streamId, position, previousPositions) {
  if (previousPositions.size === 0) return { text: '', kind: 'none' };
  if (!previousPositions.has(streamId)) return { text: 'new', kind: 'new' };
  const change = previousPositions.get(streamId) - position;
  if (change > 0) return { text: `▲ ${change}`, kind: 'up' };
  if (change < 0) return { text: `▼ ${-change}`, kind: 'down' };
  return { text: '–', kind: 'same' };
}

// The "Explain" drop-down: every signal and the points it gave.
function buildExplain(entry) {
  const details = el('details', 'explain');
  details.append(el('summary', '', 'Explain'));
  const table = el('table');
  for (const part of entry.parts) {
    const row = el('tr');
    row.append(el('th', '', part.label), el('td', '', part.detail), el('td', 'points', `+${part.points}`));
    table.append(row);
  }
  const totalRow = el('tr', 'total-row');
  totalRow.append(el('th', '', 'Total'), el('td', '', ''), el('td', 'points', String(entry.total)));
  table.append(totalRow);
  details.append(table);
  if (entry.ruleNote) details.append(el('p', 'rule-note', `Feed rule: ${entry.ruleNote}`));
  return details;
}

function buildCard(entry, position, previousPositions) {
  const { stream } = entry;
  const card = el('li', 'card');
  const move = movement(stream.id, position, previousPositions);
  if (move.kind === 'up' || move.kind === 'new') card.classList.add('just-moved');

  const rank = el('div', 'rank');
  rank.append(el('span', 'rank-number', String(position)), el('span', `move move-${move.kind}`, move.text));

  const body = el('div', 'card-body');
  const topLine = el('div', 'top-line');
  topLine.append(el('span', 'channel', stream.channel), el('span', 'tag', stream.category));
  if (isSmallCreator(entry)) topLine.append(el('span', 'tag tag-small', 'small creator'));
  body.append(topLine, el('p', 'title', stream.title));
  body.append(el('p', entry.ruleNote ? 'reason reason-rule' : 'reason', mainReason(entry)));
  body.append(buildExplain(entry));

  const stats = el('div', 'stats');
  stats.append(
    el('span', 'score', `${entry.total} pts`),
    el('span', 'viewers', `${formatViewers(stream.viewers)} watching`),
    el('span', 'uptime', `live ${stream.minutesLive}m`),
  );

  card.append(rank, body, stats);
  return card;
}

export function renderFeed(listElement, feed, previousPositions) {
  const cards = feed.map((entry, index) => buildCard(entry, index + 1, previousPositions));
  listElement.replaceChildren(...cards);
}

// Newest events first. Each event is { minute, text, kind }.
export function renderEvents(listElement, events) {
  if (events.length === 0) {
    listElement.replaceChildren(el('li', 'event-empty', 'Press Tick to move the clock forward.'));
    return;
  }
  const items = events.slice(0, 8).map((event) => {
    const item = el('li', `event event-${event.kind}`);
    item.append(el('span', 'event-minute', `${event.minute}m`), el('span', '', event.text));
    return item;
  });
  listElement.replaceChildren(...items);
}
