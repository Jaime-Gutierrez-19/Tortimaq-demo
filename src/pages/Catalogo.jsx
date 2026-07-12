import { useParams } from 'react-router-dom';
import SectionHeading from '../components/common/SectionHeading.jsx';
import CategoryFilter from '../components/product/CategoryFilter.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { productos, getProductosPorCategoria } from '../data/productos.js';
import { categorias } from '../data/categorias.js';
import styles from './Catalogo.module.css';

export default function Catalogo() {
  const { categoriaId } = useParams();
  const lista = categoriaId ? getProductosPorCategoria(categoriaId) : productos;
  const categoriaActiva = categorias.find((c) => c.id === categoriaId);

  return (
    <section className={`section ${styles.page}`}>
      <div className="container">
        <SectionHeading
          code="CAT. 01"
          label="Catálogo"
          title={categoriaActiva ? categoriaActiva.nombre : 'Todas las líneas'}
          description={
            categoriaActiva
              ? categoriaActiva.descripcion
              : 'Explora nuestras seis familias de maquinaria para masa, tortilla y tostada.'
          }
        />
        <CategoryFilter categorias={categorias} activa={categoriaId} />
        <ProductGrid productos={lista} />
      </div>
    </section>
  );
}
