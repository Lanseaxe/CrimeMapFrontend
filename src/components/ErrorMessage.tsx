import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className={styles.errorBox}>
      <strong>Ошибка:</strong> {message}
    </div>
  );
}
