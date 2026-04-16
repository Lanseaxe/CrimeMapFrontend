import type { CrimeMapItem, CrimeQueryParams } from '../types/crime';

function includesCaseInsensitive(source: string | null | undefined, value: string): boolean {
  return (source ?? '').toLowerCase().includes(value.toLowerCase());
}

function equalsCaseInsensitive(source: string | null | undefined, value: string): boolean {
  return (source ?? '').toLowerCase() === value.toLowerCase();
}

export function filterCrimePoints(items: CrimeMapItem[], filters: CrimeQueryParams): CrimeMapItem[] {
  const occurredFrom = filters.occurredFrom ? new Date(filters.occurredFrom).getTime() : null;
  const occurredTo = filters.occurredTo ? new Date(filters.occurredTo).getTime() : null;

  return items.filter((item) => {
    if (filters.districtName && !includesCaseInsensitive(item.districtName, filters.districtName)) {
      return false;
    }
    if (filters.year && item.year !== Number(filters.year)) {
      return false;
    }
    if (filters.period && item.period !== Number(filters.period)) {
      return false;
    }
    if (filters.quarterText && item.quarterText !== filters.quarterText) {
      return false;
    }
    if (filters.severity && item.severity !== filters.severity) {
      return false;
    }
    if (filters.organ && item.organ !== filters.organ) {
      return false;
    }
    if (filters.statusText && item.statusText !== filters.statusText) {
      return false;
    }
    if (filters.crimeName && !includesCaseInsensitive(item.primaryLabel, filters.crimeName)) {
      return false;
    }
    if (filters.article && !includesCaseInsensitive(item.article, filters.article)) {
      return false;
    }
    if (filters.cityName && !equalsCaseInsensitive(item.cityName, filters.cityName)) {
      return false;
    }
    if (filters.crimePlace && item.crimePlace !== filters.crimePlace) {
      return false;
    }

    if (occurredFrom !== null || occurredTo !== null) {
      const occurredAt = item.occurredAt ? new Date(item.occurredAt).getTime() : Number.NaN;
      if (Number.isNaN(occurredAt)) {
        return false;
      }
      if (occurredFrom !== null && occurredAt < occurredFrom) {
        return false;
      }
      if (occurredTo !== null && occurredAt > occurredTo) {
        return false;
      }
    }

    return true;
  });
}
