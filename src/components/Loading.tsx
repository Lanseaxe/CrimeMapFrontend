import styles from './Loading.module.css';

export function Loading() {
  return (
    <div className={styles.loadingOverlay}>
      <div className={styles.loadingBox}>
        <div className={styles.spinner} />
        <p>Загрузка данных...</p>
      </div>
    </div>
  );
}
