import type { AggregationMode, CrimeMapItem } from '../types/crime';

const DB_NAME = 'crime-map-cache';
const STORE_NAME = 'preloaded-datasets';
const DB_VERSION = 2;

interface CrimeCacheEntry {
  key: AggregationMode;
  items: CrimeMapItem[];
  updatedAt: number;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
  });
}

export async function getPreloadedCrimePoints(aggregationMode: AggregationMode): Promise<CrimeMapItem[] | null> {
  const database = await openDb();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(aggregationMode);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const entry = request.result as CrimeCacheEntry | undefined;
      resolve(entry?.items ?? null);
    };
  });
}

export async function setPreloadedCrimePoints(aggregationMode: AggregationMode, items: CrimeMapItem[]): Promise<void> {
  const database = await openDb();
  const entry: CrimeCacheEntry = {
    key: aggregationMode,
    items,
    updatedAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(entry);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
}
