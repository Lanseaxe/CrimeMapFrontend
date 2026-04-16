import axios from 'axios';
import type { CrimeLoadProgress, CrimeMapResponse, CrimeQueryParams, FiltersMetadata } from '../types/crime';
import { buildQueryParams } from '../utils/buildQueryParams';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/crimes';
const api = axios.create({
  baseURL:
    import.meta.env.DEV && rawBaseUrl.startsWith('http://localhost:8080')
      ? '/api/crimes'
      : rawBaseUrl,
  timeout: 20000,
});

interface LoadCrimeMapOptions {
  onProgress?: (progress: CrimeLoadProgress) => void;
}

export async function getFilters(): Promise<FiltersMetadata> {
  const response = await api.get<FiltersMetadata>('/filters');
  return response.data;
}

export async function getCrimePage(params: CrimeQueryParams): Promise<CrimeMapResponse> {
  const query = buildQueryParams(params);
  const response = await api.get<CrimeMapResponse>('/map', { params: query });
  return response.data;
}

export async function loadAllCrimeMapPoints(
  params: CrimeQueryParams = {},
  options: LoadCrimeMapOptions = {},
): Promise<CrimeMapResponse['items']> {
  const pageLimit = 1000;
  const allItems = [] as CrimeMapResponse['items'];
  let total = 0;
  let offset = 0;

  do {
    const page = await getCrimePage({ ...params, limit: pageLimit, offset });
    if (!page?.items) {
      break;
    }

    const validItems = page.items.filter(
      (item) => item.latitude !== null && item.longitude !== null,
    );

    allItems.push(...validItems);
    total = page.total ?? allItems.length;
    offset += page.limit ?? pageLimit;
    options.onProgress?.({
      loadedItems: allItems.length,
      totalItems: total,
      progressPercent: total === 0 ? 100 : Math.min(100, Math.round((allItems.length * 100) / total)),
    });

    if (page.items.length === 0) {
      break;
    }
  } while (offset < total);

  return allItems;
}
