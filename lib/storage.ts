export type User = { name: string };
export type SavedScore = { game: string; score: number; name: string; at: number };

const USER_KEY = "av_user";
const SCORES_KEY = "av_scores";

// El evento "storage" solo llega a otras pestañas: en esta se avisa a mano.
const listeners = new Set<() => void>();

export function subscribeUser(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

// useSyncExternalStore exige la misma referencia mientras el valor no cambie.
let cachedRaw: string | null = null;
let cachedUser: User | null = null;

function parseUser(raw: string | null): User | null {
  try {
    const value = JSON.parse(raw ?? "null");
    return typeof value?.name === "string" ? { name: value.name } : null;
  } catch {
    return null;
  }
}

export function getUser(): User | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(USER_KEY);
  } catch {}
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedUser = parseUser(raw);
  }
  return cachedUser;
}

export function setUser(user: User | null) {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  } catch {}
  listeners.forEach((notify) => notify());
}

export function saveScore(entry: Omit<SavedScore, "at">) {
  try {
    const stored = JSON.parse(localStorage.getItem(SCORES_KEY) ?? "[]");
    const all: SavedScore[] = Array.isArray(stored) ? stored : [];
    all.push({ ...entry, at: Date.now() });
    localStorage.setItem(SCORES_KEY, JSON.stringify(all));
  } catch {}
}
