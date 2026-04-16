import { useEffect, useMemo, useState } from 'react';
import { FilterPanel } from './components/FilterPanel';
import { CrimeMap } from './components/CrimeMap';
import { Loading } from './components/Loading';
import { ErrorMessage } from './components/ErrorMessage';
import { getFilters, loadAllCrimeMapPoints } from './api/crimeApi';
import type { CrimeLoadProgress, CrimeMapItem, CrimeQueryParams, FiltersMetadata } from './types/crime';
import { getPreloadedCrimePoints, setPreloadedCrimePoints } from './utils/crimeCache';
import { filterCrimePoints } from './utils/filterCrimePoints';

interface PreloadState {
  status: 'idle' | 'running' | 'completed' | 'failed';
  progressPercent: number;
  loadedItems: number;
  totalItems: number;
  message: string;
  fromCache: boolean;
}

const IDLE_PRELOAD_STATE: PreloadState = {
  status: 'idle',
  progressPercent: 0,
  loadedItems: 0,
  totalItems: 0,
  message: 'Предзагрузка не запущена',
  fromCache: false,
};

function getDefaultFilterValues(): CrimeQueryParams {
  return {
    aggregationMode: 'OFFENSES',
    districtName: '',
    year: '2022',
    period: '',
    quarterText: '',
    severity: '',
    organ: '',
    statusText: '',
    crimeName: '',
    article: '',
    cityName: '',
    crimePlace: '',
    occurredFrom: '',
    occurredTo: '',
  };
}

export default function App() {
  const [filtersMeta, setFiltersMeta] = useState<FiltersMetadata | null>(null);
  const [queryValues, setQueryValues] = useState<CrimeQueryParams>(getDefaultFilterValues());
  const [points, setPoints] = useState<CrimeMapItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preloadState, setPreloadState] = useState<PreloadState>(IDLE_PRELOAD_STATE);

  const currentAggregationMode = queryValues.aggregationMode ?? 'OFFENSES';
  const loadedCount = points.length;

  async function loadPointsForView(values: CrimeQueryParams) {
    const aggregationMode = values.aggregationMode ?? 'OFFENSES';
    try {
      const preloadedPoints = await getPreloadedCrimePoints(aggregationMode);
      if (preloadedPoints) {
        setPoints(filterCrimePoints(preloadedPoints, values));
        setPreloadState({
          status: 'completed',
          progressPercent: 100,
          loadedItems: preloadedPoints.length,
          totalItems: preloadedPoints.length,
          message: 'Фильтры применены к полностью предзагруженному набору данных',
          fromCache: true,
        });
        return;
      }
    } catch {
      setPreloadState(IDLE_PRELOAD_STATE);
    }

    const allPoints = await loadAllCrimeMapPoints({ ...values });
    setPoints(allPoints);
    setPreloadState(IDLE_PRELOAD_STATE);
  }

  useEffect(() => {
    async function initialize() {
      setLoading(true);
      setError(null);

      try {
        const filters = await getFilters();
        setFiltersMeta(filters);
        await loadPointsForView(queryValues);
      } catch {
        setError('Не удалось загрузить данные с backend. Проверьте, что сервер запущен.');
      } finally {
        setLoading(false);
      }
    }

    void initialize();
  }, []);

  const handleApplyFilters = async () => {
    setLoading(true);
    setError(null);
    setPoints([]);

    try {
      await loadPointsForView(queryValues);
    } catch {
      setError('Не удалось загрузить данные с backend. Проверьте, что сервер запущен.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetFilters = async () => {
    const defaultValues = getDefaultFilterValues();
    setQueryValues(defaultValues);
    setLoading(true);
    setError(null);
    setPoints([]);

    try {
      await loadPointsForView(defaultValues);
    } catch {
      setError('Не удалось загрузить данные с backend. Проверьте, что сервер запущен.');
    } finally {
      setLoading(false);
    }
  };

  const handlePreload = async () => {
    setError(null);
    const aggregationMode = queryValues.aggregationMode ?? 'OFFENSES';
    setPreloadState({
      status: 'running',
      progressPercent: 0,
      loadedItems: 0,
      totalItems: 0,
      message: 'Предзагрузка всей таблицы для выбранного режима агрегации',
      fromCache: false,
    });

    try {
      const allPoints = await loadAllCrimeMapPoints({ aggregationMode }, {
        onProgress: (progress: CrimeLoadProgress) => {
          setPreloadState({
            status: 'running',
            progressPercent: progress.progressPercent,
            loadedItems: progress.loadedItems,
            totalItems: progress.totalItems,
            message: 'Предзагрузка всей таблицы для выбранного режима агрегации',
            fromCache: false,
          });
        },
      });

      await setPreloadedCrimePoints(aggregationMode, allPoints);
      setPoints(filterCrimePoints(allPoints, queryValues));
      setPreloadState({
        status: 'completed',
        progressPercent: 100,
        loadedItems: allPoints.length,
        totalItems: allPoints.length,
        message: 'Вся таблица предзагружена и сохранена в браузере',
        fromCache: false,
      });
    } catch {
      setPreloadState({
        status: 'failed',
        progressPercent: 0,
        loadedItems: 0,
        totalItems: 0,
        message: 'Не удалось предзагрузить данные',
        fromCache: false,
      });
    }
  };

  const filterPanel = useMemo(
    () => (
      <FilterPanel
        filtersMeta={filtersMeta}
        values={queryValues}
        onChange={setQueryValues}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    ),
    [filtersMeta, queryValues],
  );

  return (
    <div className="appShell">
      {loading && <Loading />}
      <div className="layout">
        {filterPanel}
        <main className="content">
          <section className="statsBar">
            <div>Loaded points: {loadedCount}</div>
            <div>Aggregation mode: {currentAggregationMode}</div>
          </section>

          <section className="preloadCard">
            <div className="preloadCardHeader">
              <div>
                <strong>Предзагрузить текущую выборку</strong>
                <p>Загружает всю таблицу для текущего режима агрегации, после чего фильтры применяются локально и работают быстрее.</p>
              </div>
              <button className="preloadButton" onClick={handlePreload} type="button">
                Предзагрузить данные
              </button>
            </div>

            <div className="preloadMeta">
              <span>{preloadState.message}</span>
              <span>{preloadState.progressPercent}%</span>
            </div>

            <div className="progressTrack" aria-hidden="true">
              <div
                className={`progressFill ${preloadState.status === 'failed' ? 'isFailed' : ''}`}
                style={{ width: `${preloadState.progressPercent}%` }}
              />
            </div>

            <div className="preloadMeta">
              <span>Загружено: {preloadState.loadedItems}</span>
              <span>Всего: {preloadState.totalItems}</span>
            </div>

            {preloadState.fromCache && (
              <div className="preloadHint">Полный набор данных уже есть в браузере, текущие фильтры применены локально без нового запроса к backend.</div>
            )}
            {preloadState.status === 'completed' && !preloadState.fromCache && (
              <div className="preloadHint">Предзагрузка завершена. Теперь любые фильтры в этом режиме агрегации будут работать быстрее.</div>
            )}
            {preloadState.status === 'failed' && <ErrorMessage message={preloadState.message} />}
          </section>

          {error && <ErrorMessage message={error} />}

          <div className="mapContainer">
            <CrimeMap points={points} />
          </div>
        </main>
      </div>
    </div>
  );
}
