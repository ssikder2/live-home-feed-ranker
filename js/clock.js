// The live clock: which streams are on air at a given minute, and how many
// people are watching each one. Everything is scripted, so the same minute
// always gives the same result (no randomness).

export function isLive(stream, minute) {
  return stream.startMinute <= minute && minute < stream.endMinute;
}

// Viewer count at a given minute. Never drops below 1 (the streamer).
export function viewersAt(stream, minute) {
  const firstSeenMinute = Math.max(stream.startMinute, 0);
  const minutesSinceFirstSeen = minute - firstSeenMinute;
  return Math.max(1, stream.viewers + stream.perMinute * minutesSinceFirstSeen);
}

// A snapshot of every live stream at this minute, with its current
// viewer count and how long it has been live.
export function liveStreamsAt(streams, minute) {
  return streams
    .filter((stream) => isLive(stream, minute))
    .map((stream) => ({
      ...stream,
      viewers: viewersAt(stream, minute),
      minutesLive: minute - stream.startMinute,
    }));
}

// Which streams went live or ended when the clock moved from one minute to the next.
export function changesBetween(streams, fromMinute, toMinute) {
  const started = streams.filter((s) => !isLive(s, fromMinute) && isLive(s, toMinute));
  const ended = streams.filter((s) => isLive(s, fromMinute) && !isLive(s, toMinute));
  return { started, ended };
}
