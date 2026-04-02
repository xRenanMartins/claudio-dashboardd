/**
 * Abstração de persistência: integra com `window.storage` (ex.: host Electron)
 * ou faz fallback para localStorage no browser.
 * Use chaves completas (ex.: `cm_obras`), como no app legado.
 */
async function getFromWindowStorage(key: string): Promise<string | null> {
  const api = typeof window !== "undefined" ? window.storage : undefined;
  if (!api?.get) return null;
  try {
    const r = await api.get(key);
    return r?.value ?? null;
  } catch {
    return null;
  }
}

async function setToWindowStorage(key: string, value: string): Promise<void> {
  const api = typeof window !== "undefined" ? window.storage : undefined;
  if (!api?.set) return;
  try {
    await api.set(key, value);
  } catch {
    /* ignore */
  }
}

export const appStorage = {
  async get<T>(key: string): Promise<T | null> {
    const fromHost = await getFromWindowStorage(key);
    if (fromHost != null) {
      try {
        return JSON.parse(fromHost) as T;
      } catch {
        return null;
      }
    }
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    const json = JSON.stringify(value);
    await setToWindowStorage(key, json);
    try {
      localStorage.setItem(key, json);
    } catch {
      /* quota / private mode */
    }
  },
};
