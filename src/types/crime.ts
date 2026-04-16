export type AggregationMode = 'OFFENSES' | 'INCIDENTS';

export interface CrimeMapItem {
  rowId: number | null;
  sourceId: number;
  districtName: string;
  fullAddress: string;
  latitude: number | null;
  longitude: number | null;
  occurredAt: string;
  primaryLabel: string;
  year: number | null;
  period: number | null;
  quarterText: string | null;
  severity: string;
  organ: string | null;
  statusText: string;
  article: string | null;
  cityName: string | null;
  crimePlace: string | null;
  offenseCount: number;
  incidentCount: number;
}

export interface CrimeMapResponse {
  aggregationMode: AggregationMode;
  total: number;
  limit: number;
  offset: number;
  items: CrimeMapItem[];
}

export interface FiltersMetadata {
  districts: string[];
  crimeNames: string[];
  years: Array<number | string>;
  periods: Array<number | string>;
  quarterTexts: string[];
  severities: string[];
  statuses: string[];
  organs: string[];
  crimePlaces: string[];
}

export interface CrimeQueryParams {
  aggregationMode?: AggregationMode;
  districtName?: string;
  year?: string;
  period?: string;
  quarterText?: string;
  severity?: string;
  organ?: string;
  statusText?: string;
  crimeName?: string;
  article?: string;
  cityName?: string;
  crimePlace?: string;
  occurredFrom?: string;
  occurredTo?: string;
  limit?: number;
  offset?: number;
}

export interface CrimeLoadProgress {
  loadedItems: number;
  totalItems: number;
  progressPercent: number;
}
