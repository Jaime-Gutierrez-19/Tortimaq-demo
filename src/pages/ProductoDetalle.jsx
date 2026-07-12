import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle2 } from 'lucide-react';
import Nameplate from '../components/common/Nameplate.jsx';
import Viewer3D from '../components/viewer3d/Viewer3D.jsx';
import FichaTecnica from '../components/product/FichaTecnica.jsx';
import { getProductoPorId } from '../data/productos.js';
import { categorias } from '../data/categorias.js';
import styles from './ProductoDetalle.module.css';

export default function ProductoDetalle() {
  const { productoId } = useParams();
  const producto = getProductoPorId(productoId);
  const [imagenActiva, setImagenActiva] = useState(0);
  const [vista, setVista] = useState('galeria'); // 'galeria' | '3d'

  if (!producto) return <Navigate to="/catalogo" replace />;

  const categoria = categorias.find((c) => c.id === producto.categoria);

  return (
    <section className={`section ${styles.page}`}>
      <div className="container">
        <Link to="/catalogo" className={styles.back}>
          <ArrowLeft size={15} /> Volver al catálogo
        </Link>

        <div className={styles.header}>
          <Nameplate code={`REF. ${producto.id.toUpperCase()}`} label={categoria?.nombre || 'Maquinaria'} />
          <h1 className={styles.title}>{producto.nombre}</h1>
          <p className={styles.summary}>{producto.resumen}</p>
        </div>

        <div className={styles.mediaSection}>
          <div className={styles.viewToggle}>
            <button
              type="button"
              data-active={vista === 'galeria'}
              onClick={() => setVista('galeria')}
            >
              Galería
            </button>
            <button
              type="button"
              data-active={vista === '3d'}
              onClick={() => setVista('3d')}
            >
              Modelo 3D
            </button>
          </div>

          {vista === 'galeria' ? (
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <img
                  src={producto.galeria[imagenActiva]}
                  alt={producto.nombre}
                  onError={(e) => { e.currentTarget.style.opacity = 0.15; }}
                />
              </div>
              {producto.galeria.length > 1 && (
                <div className={styles.thumbs}>
                  {producto.galeria.map((src, i) => (
                    <button
                      key={src}
                      className={styles.thumb}
                      data-active={i === imagenActiva}
                      onClick={() => setImagenActiva(i)}
                      aria-label={`Ver imagen ${i + 1}`}
                    >
                      <img src={src} alt="" onError={(e) => { e.currentTarget.style.opacity = 0.15; }} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Viewer3D variant={producto.modelo3d} height={480} />
          )}
        </div>

        <div className={styles.grid}>
          <div className={styles.mainCol}>
            <h3>Beneficios</h3>
            <ul className={styles.beneficios}>
              {producto.beneficios.map((b) => (
                <li key={b}>
                  <CheckCircle2 size={16} color="var(--accent)" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <h3 className={styles.fichaTitle}>Ficha técnica</h3>
            <FichaTecnica datos={producto.fichaTecnica} />

            <div className={styles.videoPlaceholder}>
              <span className={styles.videoLabel}>Espacio reservado — video / animación de proceso</span>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.quoteCard}>
              <h3>¿Te interesa este equipo?</h3>
              <p>Solicita una cotización con tu capacidad de producción requerida.</p>
              <Link to="/contacto" className="btn btn-primary">
                Solicitar cotización <FileText size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
