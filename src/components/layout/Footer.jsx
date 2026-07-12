import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { empresa } from '../../data/empresa.js';
import { categorias } from '../../data/categorias.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <div className={styles.brand}>
            <span className={styles.brandMark}>TM</span>
            <span className={styles.brandName}>{empresa.nombre}</span>
          </div>
          <p className={styles.tagline}>{empresa.eslogan}</p>
          <p className={styles.note}>Datos de contacto mock — editables antes de publicar.</p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Líneas de producto</h4>
          <ul className={styles.list}>
            {categorias.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link to={`/catalogo/${c.id}`}>{c.nombre}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Empresa</h4>
          <ul className={styles.list}>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/propuesta-digital">Propuesta digital</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contacto de ventas</h4>
          <ul className={styles.contactList}>
            <li><Phone size={15} /><a href={`tel:${empresa.telefonoVentas}`}>{empresa.telefonoVentas}</a></li>
            <li><MessageCircle size={15} /><a href={`https://wa.me/${empresa.whatsapp.replace(/\D/g, '')}`}>WhatsApp ventas</a></li>
            <li><Mail size={15} /><a href={`mailto:${empresa.correoVentas}`}>{empresa.correoVentas}</a></li>
            <li><MapPin size={15} /><span>{empresa.ubicacion}</span></li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} {empresa.nombre}. Todos los derechos reservados.</span>
        <span className={styles.bottomNote}>Demo de rediseño — contenido de muestra</span>
      </div>
    </footer>
  );
}
