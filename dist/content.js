// Groove catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Shuffle play","Ad-supported","Standard audio"]},{"id":"plus","label":"Premium","cents":900,"features":["Full catalog","Offline listening","No ads"]},{"id":"studio","label":"Family","cents":1900,"features":["6 accounts","Explicit filter","Very high audio"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline listening","description":"Download songs for offline play.","plan":"plus"},{"id":"highResolution","name":"Very high audio","description":"Stream at the highest audio quality.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Midnight Drive", artist: "Aurora Skyline", album: "Neon Coast", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Velvet Static", artist: "The Late Century", album: "Neon Coast", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Solar Flare", artist: "Mirrorwave", album: "Long Play", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Midnight Drive (Slowed)", artist: "Aurora Skyline", album: "Neon Coast", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Velvet Static (Live)", artist: "The Late Century", album: "Neon Coast", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Solar Flare (Remix)", artist: "Mirrorwave", album: "Long Play", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Aurora Skyline", album: "Neon Coast", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "The Late Century", album: "Neon Coast", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Mirrorwave", album: "Long Play", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Aurora Skyline", album: "Neon Coast", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Velvet Static — Extended", artist: "The Late Century", album: "Neon Coast", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Solar Flare — Deluxe Mix", artist: "Mirrorwave", album: "Long Play", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "Neon Coast", place: "Playlist cover", alt: "Synthwave city lights" },
  { id: 'shore', title: "Late Century", place: "Album art", alt: "A neon tunnel" },
  { id: 'ridge', title: "Long Play", place: "Album art", alt: "Vinyl records stacked" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
