import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import Nameplate from '../common/Nameplate.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Nameplate code="EST. MX" label="Fabricación de maquinaria industrial" />
          <h1 className={styles.title}>
            Maquinaria que <span className={styles.accentWord}>produce sin parar</span>
          </h1>
          <p className={styles.subtitle}>
            Diseñamos y fabricamos líneas para tortilla, tostada y masa con
            ingeniería propia: capacidad de producción real, refacciones
            disponibles en México y soporte técnico directo con quien
            construyó tu equipo.
          </p>
          <div className={styles.actions}>
            <Link to="/catalogo" className="btn btn-primary">
              Ver catálogo <ArrowRight size={16} />
            </Link>
            <Link to="/contacto" className="btn btn-secondary">
              <FileText size={16} /> Solicitar cotización
            </Link>
          </div>

          <dl className={styles.stats}>
            <div>
              <dt>+25</dt>
              <dd>años de experiencia en manufactura</dd>
            </div>
            <div>
              <dt>6</dt>
              <dd>líneas de maquinaria en catálogo</dd>
            </div>
            <div>
              <dt>MX</dt>
              <dd>diseño, fabricación y soporte locales</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div className={styles.frame}>
            <img
              src="/assets/productos/tr-450-01.jpg"
              alt="Render de línea automática de tortilla TR-450"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className={styles.frameLabel}>
              <span className={styles.frameCode}>REF. TR-450</span>
              <span>Línea Automática — render de referencia</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
