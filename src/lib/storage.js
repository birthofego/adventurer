const STORE_KEY = 'adventurer.v1';
const TWEAK_KEY = 'adventurer.tweaks';

export function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || null;
  } catch {
    return null;
  }
}

export function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

export function loadTweaks(defaults) {
  try {
    const raw = localStorage.getItem(TWEAK_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

export function saveTweaks(tweaks) {
  localStorage.setItem(TWEAK_KEY, JSON.stringify(tweaks));
}
