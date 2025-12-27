import { create } from 'zustand';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

interface DataCacheStore {
  cache: Map<string, CacheEntry<any>>;
  get: <T>(key: string) => T | null;
  set: <T>(key: string, data: T, ttl?: number) => void;
  clear: (key?: string) => void;
  isStale: (key: string, ttl?: number) => boolean;
}

const DEFAULT_TTL = 60 * 1000; // 1 minute

export const useDataCacheStore = create<DataCacheStore>((set, get) => ({
  cache: new Map(),

  get: <T>(key: string): T | null => {
    const entry = get().cache.get(key);
    if (!entry) return null;
    
    if (get().isStale(key)) {
      get().clear(key);
      return null;
    }
    
    return entry.data as T;
  },

  set: <T>(key: string, data: T, ttl = DEFAULT_TTL) => {
    const cache = new Map(get().cache);
    cache.set(key, {
      data,
      timestamp: Date.now(),
    });
    set({ cache });
  },

  clear: (key?: string) => {
    if (key) {
      const cache = new Map(get().cache);
      cache.delete(key);
      set({ cache });
    } else {
      set({ cache: new Map() });
    }
  },

  isStale: (key: string, ttl = DEFAULT_TTL) => {
    const entry = get().cache.get(key);
    if (!entry) return true;
    return Date.now() - entry.timestamp > ttl;
  },
}));

