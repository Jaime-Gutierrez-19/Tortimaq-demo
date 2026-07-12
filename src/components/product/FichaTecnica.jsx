import styles from './FichaTecnica.module.css';

export default function FichaTecnica({ datos }) {
  return (
    <div className={styles.sheet}>
      <div className={styles.header}>
        <span>Parámetro</span>
        <span>Valor</span>
      </div>
      {datos.map((row) => (
        <div key={row.label} className={styles.row}>
          <span className={styles.label}>{row.label}</span>
          <span className={styles.value}>{row.valor}</span>
        </div>
      ))}
    </div>
  );
}
