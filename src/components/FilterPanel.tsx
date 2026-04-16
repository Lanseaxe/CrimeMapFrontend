import type { AggregationMode, FiltersMetadata, CrimeQueryParams } from '../types/crime';
import styles from './FilterPanel.module.css';

interface FilterPanelProps {
  filtersMeta: FiltersMetadata | null;
  values: CrimeQueryParams;
  onChange: (value: CrimeQueryParams) => void;
  onApply: () => void;
  onReset: () => void;
}

const aggregationOptions: AggregationMode[] = ['OFFENSES', 'INCIDENTS'];

function buildSelectOptions(items: Array<string | number>) {
  return items.map((option) => (
    <option key={String(option)} value={String(option)}>
      {option}
    </option>
  ));
}

export function FilterPanel({ filtersMeta, values, onChange, onApply, onReset }: FilterPanelProps) {
  const handleFieldChange = (field: keyof CrimeQueryParams, value: string) => {
    onChange({ ...values, [field]: value });
  };

  return (
    <aside className={styles.panel}>
      <h1>Crime Map of Almaty</h1>
      <div className={styles.panelSection}>
        <label>aggregationMode</label>
        <select
          value={values.aggregationMode ?? 'OFFENSES'}
          onChange={(event) => handleFieldChange('aggregationMode', event.target.value)}
        >
          {aggregationOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>districtName</label>
        <select value={values.districtName ?? ''} onChange={(event) => handleFieldChange('districtName', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.districts)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>year</label>
        <select value={values.year ?? ''} onChange={(event) => handleFieldChange('year', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.years)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>period</label>
        <select value={values.period ?? ''} onChange={(event) => handleFieldChange('period', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.periods)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>quarterText</label>
        <select value={values.quarterText ?? ''} onChange={(event) => handleFieldChange('quarterText', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.quarterTexts)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>severity</label>
        <select value={values.severity ?? ''} onChange={(event) => handleFieldChange('severity', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.severities)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>organ</label>
        <select value={values.organ ?? ''} onChange={(event) => handleFieldChange('organ', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.organs)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>statusText</label>
        <select value={values.statusText ?? ''} onChange={(event) => handleFieldChange('statusText', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.statuses)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>crimeName</label>
        <select value={values.crimeName ?? ''} onChange={(event) => handleFieldChange('crimeName', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.crimeNames)}
        </select>
      </div>

      <div className={styles.panelSection}>
        <label>article</label>
        <input value={values.article ?? ''} onChange={(event) => handleFieldChange('article', event.target.value)} />
      </div>

      <div className={styles.panelSection}>
        <label>cityName</label>
        <input value={values.cityName ?? ''} onChange={(event) => handleFieldChange('cityName', event.target.value)} />
      </div>

      <div className={styles.panelSection}>
        <label>crimePlace</label>
        <select value={values.crimePlace ?? ''} onChange={(event) => handleFieldChange('crimePlace', event.target.value)}>
          <option value="">Все</option>
          {filtersMeta && buildSelectOptions(filtersMeta.crimePlaces)}
        </select>
      </div>

      <div className={styles.panelSectionRow}>
        <div>
          <label>occurredFrom</label>
          <input
            type="datetime-local"
            value={values.occurredFrom ?? ''}
            onChange={(event) => handleFieldChange('occurredFrom', event.target.value)}
          />
        </div>
        <div>
          <label>occurredTo</label>
          <input
            type="datetime-local"
            value={values.occurredTo ?? ''}
            onChange={(event) => handleFieldChange('occurredTo', event.target.value)}
          />
        </div>
      </div>

      <div className={styles.buttonRow}>
        <button className={styles.primaryButton} onClick={onApply} type="button">
          Apply filters
        </button>
        <button className={styles.secondaryButton} onClick={onReset} type="button">
          Reset filters
        </button>
      </div>
    </aside>
  );
}
