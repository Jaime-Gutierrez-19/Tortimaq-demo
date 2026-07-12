import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Wrench, Truck } from 'lucide-react';
import Hero from '../components/home/Hero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import Viewer3D from '../components/viewer3d/Viewer3D.jsx';
import { productos } from '../data/productos.js';
import { categorias } from '../data/categorias.js';
import styles from './Home.module.css';

const destacados = productos.slice(0, 3);

const pilares = [
  {
    icon: ShieldCheck,
    titulo: 'Ingeniería propia',
    texto: 'Cada línea se diseña y valida en México, con planos y control de calidad propios.',
  },
  {
    icon: Wrench,
    titulo: 'Refacciones disponibles',
    texto: 'Piezas de desgaste y consumibles en almacén, sin depender de importación.',
  },
  {
    icon: Truck,
    titulo: 'Instalación y soporte',
    texto: 'Puesta en marcha en planta y soporte técnico directo con el equipo que fabricó tu máquina.',
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className={`section ${styles.pillars}`}>
        <div className="container">
          <div className={styles.pillarsGrid}>
            {pilares.map(({ icon: Icon, titulo, texto }) => (
              <div key={titulo} className={styles.pillar}>
                <Icon size={22} color="var(--accent)" />
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            code="SEC. 01"
            label="Catálogo destacado"
            title="Líneas más solicitadas"
            description="Una muestra de nuestras líneas de mayor rotación. El catálogo completo incluye seis familias de producto."
          />
          <ProductGrid productos={destacados} />
          <div className={styles.moreLink}>
            <Link to="/catalogo" className="btn btn-secondary">
              Ver catálogo completo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.viewerLayout}>
            <SectionHeading
              code="SEC. 02"
              label="Inspección técnica 3D"
              title="Explora el equipo antes de cotizar"
              description="Gira, acerca y observa el ensamble desde cualquier ángulo. En el sitio final, cada ficha de producto incluirá el modelo 3D real exportado desde SolidWorks."
            />
            <Viewer3D variant="linea-automatica" />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            code="SEC. 03"
            label="Categorías"
            title="Una línea para cada etapa del proceso"
          />
          <div className={styles.categoryGrid}>
            {categorias.map((c) => (
              <Link key={c.id} to={`/catalogo/${c.id}`} className={styles.categoryCard}>
                <span className={styles.categoryName}>{c.nombre}</span>
                <p>{c.descripcion}</p>
                <span className={styles.categoryLink}>Ver equipos <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.cta}`}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2>¿Listo para dimensionar tu línea?</h2>
            <p>Cuéntanos tu capacidad requerida y tipo de producto; te enviamos una propuesta técnica.</p>
          </div>
          <Link to="/contacto" className="btn btn-on-dark btn-primary">
            Solicitar cotización <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
