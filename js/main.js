// Wires the controls to the ranking pipeline:
//   clock -> live streams -> scoring -> feed rules -> view

import { STREAMS, VIEWERS, CLOCK_END } from './data.js';
import { liveStreamsAt, changesBetween } from './clock.js';
import { DEFAULT_WEIGHTS, scoreAll } from './scoring.js';
import { DEFAULT_RULES, NO_RULES, buildFeed, countChangedSlots } from './feedRules.js';
import { renderFeed, renderEvents } from './view.js';

const AUTO_PLAY_MS = 1000;

const state = {
  viewer: VIEWERS[0],
  weights: { ...DEFAULT_WEIGHTS },
  rules: { ...DEFAULT_RULES },
  minute: 0,
  previousPositions: new Map(), // stream id -> position shown last time
  events: [],
  autoPlayTimer: null,
};

const page = {
  viewerSelect: document.getElementById('viewer-select'),
  viewerSummary: document.getElementById('viewer-summary'),
  weightInputs: document.querySelectorAll('input[data-weight]'),
  ruleInputs: document.querySelectorAll('input[data-rule]'),
  clockMinute: document.getElementById('clock-minute'),
  tickButton: document.getElementById('tick-button'),
  playButton: document.getElementById('play-button'),
  resetButton: document.getElementById('reset-button'),
  eventLog: document.getElementById('event-log'),
  feedTitle: document.getElementById('feed-title'),
  feedSummary: document.getElementById('feed-summary'),
  feedList: document.getElementById('feed-list'),
};

// Run the whole pipeline and redraw.
function update() {
  const live = liveStreamsAt(STREAMS, state.minute);
  const scored = scoreAll(live, state.viewer, state.weights);
  const feed = buildFeed(scored, state.rules);
  const pointsOnlyFeed = buildFeed(scored, NO_RULES);
  const changed = countChangedSlots(feed, pointsOnlyFeed);

  renderFeed(page.feedList, feed, state.previousPositions);
  renderEvents(page.eventLog, state.events);

  page.feedTitle.textContent = `Home feed for ${state.viewer.name.split(',')[0]}`;
  page.feedSummary.textContent =
    `${feed.length} streams live · feed rules changed ${changed} of ${feed.length} slots compared with points alone`;
  page.clockMinute.textContent = `Minute ${state.minute} of ${CLOCK_END}`;
  page.tickButton.disabled = state.minute >= CLOCK_END;

  state.previousPositions = new Map(feed.map((entry, index) => [entry.stream.id, index + 1]));
}

function describeViewer(viewer) {
  const follows = viewer.follows.length ? viewer.follows.join(', ') : 'nobody';
  const likes = viewer.favoriteCategories.length ? viewer.favoriteCategories.join(', ') : 'nothing yet';
  return `Follows ${follows}. Likes ${likes}.`;
}

// Move the clock one minute and log streams that started or ended.
function tick() {
  if (state.minute >= CLOCK_END) {
    stopAutoPlay();
    return;
  }
  const next = state.minute + 1;
  const { started, ended } = changesBetween(STREAMS, state.minute, next);
  started.forEach((s) => state.events.unshift({ minute: next, kind: 'start', text: `${s.channel} went live (${s.category})` }));
  ended.forEach((s) => state.events.unshift({ minute: next, kind: 'end', text: `${s.channel} ended` }));
  state.minute = next;
  update();
}

function startAutoPlay() {
  state.autoPlayTimer = setInterval(tick, AUTO_PLAY_MS);
  page.playButton.textContent = 'Pause';
  page.playButton.setAttribute('aria-pressed', 'true');
}

function stopAutoPlay() {
  clearInterval(state.autoPlayTimer);
  state.autoPlayTimer = null;
  page.playButton.textContent = 'Auto-play';
  page.playButton.setAttribute('aria-pressed', 'false');
}

function reset() {
  stopAutoPlay();
  state.minute = 0;
  state.events = [];
  state.previousPositions = new Map();
  update();
}

function setUpControls() {
  for (const viewer of VIEWERS) {
    page.viewerSelect.append(new Option(viewer.name, viewer.id));
  }
  page.viewerSummary.textContent = describeViewer(state.viewer);
  page.viewerSelect.addEventListener('change', () => {
    state.viewer = VIEWERS.find((v) => v.id === page.viewerSelect.value);
    page.viewerSummary.textContent = describeViewer(state.viewer);
    update();
  });

  for (const input of page.weightInputs) {
    const name = input.dataset.weight;
    const output = document.getElementById(`out-${name}`);
    input.value = state.weights[name];
    output.textContent = input.value;
    input.addEventListener('input', () => {
      state.weights[name] = Number(input.value);
      output.textContent = input.value;
      update();
    });
  }

  for (const input of page.ruleInputs) {
    input.checked = state.rules[input.dataset.rule];
    input.addEventListener('change', () => {
      state.rules[input.dataset.rule] = input.checked;
      update();
    });
  }

  page.tickButton.addEventListener('click', tick);
  page.playButton.addEventListener('click', () => (state.autoPlayTimer ? stopAutoPlay() : startAutoPlay()));
  page.resetButton.addEventListener('click', reset);
}

setUpControls();
update();
