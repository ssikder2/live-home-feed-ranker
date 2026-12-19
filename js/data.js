// Made-up sample data. Every channel name, title and number here is invented.
//
// The clock runs from minute 0 to CLOCK_END. Each stream has a scripted
// window: it is live when startMinute <= minute < endMinute. A negative
// startMinute means it was already live when the clock started.
//
// "viewers" is the audience when the stream first appears on the clock
// (minute 0, or its start time if later). "perMinute" is how many viewers it
// gains (or loses, if negative) each minute after that.

export const CLOCK_END = 120;

export const STREAMS = [
  // Speedrunning
  { id: 's1', channel: 'PixelPaceRuns', category: 'Speedrunning', title: 'Any% world record attempts', startMinute: -90, endMinute: 75, viewers: 14200, perMinute: 30 },
  { id: 's2', channel: 'FrameSkipFiona', category: 'Speedrunning', title: 'Learning a new route, chat helps', startMinute: -20, endMinute: 110, viewers: 2300, perMinute: 15 },
  { id: 's3', channel: 'GlitchlessGabe', category: 'Speedrunning', title: 'Glitchless marathon, day 3', startMinute: 5, endMinute: 200, viewers: 640, perMinute: 12 },
  { id: 's4', channel: 'TinyTimerTess', category: 'Speedrunning', title: 'First ever speedrun stream!', startMinute: 12, endMinute: 90, viewers: 4, perMinute: 1 },
  { id: 's5', channel: 'SplitSecondSol', category: 'Speedrunning', title: 'Practicing the hard tricks', startMinute: -40, endMinute: 30, viewers: 180, perMinute: -2 },
  { id: 's6', channel: 'WarpZoneWes', category: 'Speedrunning', title: 'Race night against friends', startMinute: 45, endMinute: 160, viewers: 3100, perMinute: 40 },
  // Just Chatting
  { id: 's7', channel: 'MorningMugMarco', category: 'Just Chatting', title: 'Coffee and chat', startMinute: -60, endMinute: 50, viewers: 39000, perMinute: -150 },
  { id: 's8', channel: 'LateNightLina', category: 'Just Chatting', title: 'Q&A, ask me anything', startMinute: 30, endMinute: 200, viewers: 8800, perMinute: 60 },
  { id: 's9', channel: 'QuietCornerQi', category: 'Just Chatting', title: 'Small talk, slow pace', startMinute: -10, endMinute: 100, viewers: 23, perMinute: 0 },
  { id: 's10', channel: 'HotTakeHank', category: 'Just Chatting', title: 'Reacting to the news', startMinute: -120, endMinute: 40, viewers: 21000, perMinute: -80 },
  { id: 's11', channel: 'PodcastPals', category: 'Just Chatting', title: 'Weekly podcast, live', startMinute: 60, endMinute: 180, viewers: 5400, perMinute: 25 },
  { id: 's12', channel: 'ChatterBoxCleo', category: 'Just Chatting', title: 'Just hanging out', startMinute: 0, endMinute: 120, viewers: 310, perMinute: 3 },
  // Cooking
  { id: 's13', channel: 'SlowSimmerSam', category: 'Cooking', title: 'Sunday soup from scratch', startMinute: -30, endMinute: 95, viewers: 1200, perMinute: 8 },
  { id: 's14', channel: 'KnifeSkillsKai', category: 'Cooking', title: 'Knife skills 101', startMinute: 20, endMinute: 140, viewers: 450, perMinute: 6 },
  { id: 's15', channel: 'BreadByBea', category: 'Cooking', title: 'Sourdough, hour six', startMinute: -300, endMinute: 60, viewers: 75, perMinute: 1 },
  { id: 's16', channel: 'MidnightNoodles', category: 'Cooking', title: 'Making ramen for chat', startMinute: 70, endMinute: 200, viewers: 2600, perMinute: 20 },
  { id: 's17', channel: 'SpiceRackRavi', category: 'Cooking', title: 'Cooking with whatever is left', startMinute: -15, endMinute: 45, viewers: 12, perMinute: 0 },
  { id: 's18', channel: 'GrillMasterGus', category: 'Cooking', title: 'Big backyard grill stream', startMinute: 90, endMinute: 200, viewers: 6100, perMinute: 50 },
  // Music
  { id: 's19', channel: 'LofiLighthouse', category: 'Music', title: 'Lofi beats to study to', startMinute: -600, endMinute: 300, viewers: 18500, perMinute: 10 },
  { id: 's20', channel: 'PianoPetra', category: 'Music', title: 'Taking requests on piano', startMinute: -45, endMinute: 70, viewers: 980, perMinute: -4 },
  { id: 's21', channel: 'GarageBandGio', category: 'Music', title: 'Writing a song live', startMinute: 25, endMinute: 115, viewers: 60, perMinute: 2 },
  { id: 's22', channel: 'DrumLineDee', category: 'Music', title: 'Drum covers, first stream', startMinute: 50, endMinute: 150, viewers: 3, perMinute: 1 },
  { id: 's23', channel: 'SynthSundays', category: 'Music', title: 'Modular synth jam', startMinute: 10, endMinute: 80, viewers: 1500, perMinute: 5 },
  { id: 's24', channel: 'OpenMicOlu', category: 'Music', title: 'Open mic night, sign up in chat', startMinute: 80, endMinute: 200, viewers: 40, perMinute: 3 },
  // Indie Games
  { id: 's25', channel: 'PaperLanternPlays', category: 'Indie Games', title: 'Blind playthrough of a puzzle game', startMinute: -25, endMinute: 85, viewers: 2900, perMinute: 10 },
  { id: 's26', channel: 'DungeonDiaries', category: 'Indie Games', title: 'Roguelike runs, chat picks items', startMinute: 15, endMinute: 135, viewers: 760, perMinute: 9 },
  { id: 's27', channel: 'RetroRayna', category: 'Indie Games', title: 'Old indie classics', startMinute: -50, endMinute: 55, viewers: 7, perMinute: 0 },
  { id: 's28', channel: 'DevlogDan', category: 'Indie Games', title: 'Making my own game live', startMinute: 35, endMinute: 125, viewers: 95, perMinute: 2 },
  { id: 's29', channel: 'TinyDungeonToni', category: 'Indie Games', title: 'Day one of a brand new indie', startMinute: 100, endMinute: 200, viewers: 1100, perMinute: 30 },
  { id: 's30', channel: 'PixelPotluck', category: 'Indie Games', title: 'Community game jam picks', startMinute: -5, endMinute: 65, viewers: 4300, perMinute: -10 },
  // Cozy Games
  { id: 's31', channel: 'MossyMeadows', category: 'Cozy Games', title: 'Farm sim, year two', startMinute: -35, endMinute: 105, viewers: 2100, perMinute: 6 },
  { id: 's32', channel: 'TeaAndTiles', category: 'Cozy Games', title: 'Cozy puzzles and tea', startMinute: 8, endMinute: 95, viewers: 54, perMinute: 1 },
  { id: 's33', channel: 'LanternLake', category: 'Cozy Games', title: 'Fishing game, chill vibes', startMinute: -70, endMinute: 40, viewers: 870, perMinute: -5 },
  { id: 's34', channel: 'HoneyHollow', category: 'Cozy Games', title: 'Decorating my island', startMinute: 40, endMinute: 170, viewers: 6800, perMinute: 20 },
  { id: 's35', channel: 'SnugBugSora', category: 'Cozy Games', title: 'First time cozy streamer', startMinute: 55, endMinute: 150, viewers: 3, perMinute: 1 },
  { id: 's36', channel: 'CottageCoreCass', category: 'Cozy Games', title: 'Building a cozy village', startMinute: -10, endMinute: 120, viewers: 330, perMinute: 2 },
  // Art
  { id: 's37', channel: 'InkAndIvy', category: 'Art', title: "Drawing chat's pets", startMinute: -20, endMinute: 75, viewers: 640, perMinute: 3 },
  { id: 's38', channel: 'ClayDayCal', category: 'Art', title: 'Pottery wheel, live', startMinute: 30, endMinute: 110, viewers: 26, perMinute: 1 },
  { id: 's39', channel: 'MuralMira', category: 'Art', title: 'Painting a giant mural', startMinute: 65, endMinute: 200, viewers: 1900, perMinute: 15 },
  { id: 's40', channel: 'SketchSprint', category: 'Art', title: 'Five-minute sketch challenge', startMinute: -5, endMinute: 35, viewers: 8800, perMinute: -40 },
];

// Three sample viewers. "follows" lists channel names they follow.
export const VIEWERS = [
  {
    id: 'riley',
    name: 'Riley, speedrun fan',
    follows: ['PixelPaceRuns', 'FrameSkipFiona', 'GlitchlessGabe', 'RetroRayna'],
    favoriteCategories: ['Speedrunning', 'Indie Games'],
  },
  {
    id: 'mina',
    name: 'Mina, cozy games and cooking',
    follows: ['SlowSimmerSam', 'MossyMeadows', 'BreadByBea', 'TeaAndTiles'],
    favoriteCategories: ['Cozy Games', 'Cooking'],
  },
  {
    id: 'newbie',
    name: 'New user, follows nobody',
    follows: [],
    favoriteCategories: [],
  },
];
