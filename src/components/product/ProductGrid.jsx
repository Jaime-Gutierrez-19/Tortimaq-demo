import ProductCard from './ProductCard.jsx';
import styles from './ProductGrid.module.css';

export default function ProductGrid({ productos }) {
  if (!productos.length) {
    return <p className={styles.empty}>No hay equipos en esta categoría todavía.</p>;
  }
  return (
    <div className={styles.grid}>
      {productos.map((p) => (
        <ProductCard key={p.id} producto={p} />
      ))}
    </div>
  );
}
