import type { CrimeQueryParams } from '../types/crime';

export function buildQueryParams(values: CrimeQueryParams): Record<string, string | number> {
  const params: Record<string, string | number> = {};

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    const trimmed = String(value).trim();
    if (trimmed === '') {
      return;
    }

    if (key === 'occurredFrom' || key === 'occurredTo') {
      const date = new Date(trimmed);
      if (!Number.isNaN(date.getTime())) {
        params[key] = date.toISOString();
      }
      return;
    }

    params[key] = trimmed;
  });

  return params;
}
