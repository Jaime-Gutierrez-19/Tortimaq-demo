import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import styles from './ProductCard.module.css';

export default function ProductCard({ producto }) {
  return (
    <Link to={`/producto/${producto.id}`} className={styles.card}>
      <div className={styles.media}>
        <img
          src={producto.imagenPrincipal}
          alt={producto.nombre}
          onError={(e) => { e.currentTarget.style.opacity = 0; }}
        />
        <span className={styles.code}>REF. {producto.id.toUpperCase()}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{producto.nombre}</h3>
        <p className={styles.summary}>{producto.resumen}</p>
        <span className={styles.link}>
          Ver ficha técnica <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
