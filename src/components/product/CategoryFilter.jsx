import { Link } from 'react-router-dom';
import styles from './CategoryFilter.module.css';

export default function CategoryFilter({ categorias, activa }) {
  return (
    <div className={styles.filters}>
      <Link
        to="/catalogo"
        className={styles.chip}
        data-active={!activa}
      >
        Todas
      </Link>
      {categorias.map((c) => (
        <Link
          key={c.id}
          to={`/catalogo/${c.id}`}
          className={styles.chip}
          data-active={activa === c.id}
        >
          {c.nombre}
        </Link>
      ))}
    </div>
  );
}
