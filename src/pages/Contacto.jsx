import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import { empresa } from '../data/empresa.js';
import styles from './Contacto.module.css';

export default function Contacto() {
  return (
    <section className={`section ${styles.page}`}>
      <div className="container">
        <SectionHeading
          code="CONT. 01"
          label="Contacto"
          title="Hablemos de tu línea de producción"
          description="Completa el formulario o contáctanos directamente; nuestro equipo de ventas responde en menos de 24 horas hábiles."
        />

        <div className={styles.grid}>
          <ContactForm />

          <aside className={styles.info}>
            <div className={styles.infoItem}>
              <Phone size={18} color="var(--accent)" />
              <div>
                <span className={styles.infoLabel}>Ventas</span>
                <a href={`tel:${empresa.telefonoVentas}`}>{empresa.telefonoVentas}</a>
              </div>
            </div>
            <div className={styles.infoItem}>
              <Mail size={18} color="var(--accent)" />
              <div>
                <span className={styles.infoLabel}>Correo</span>
                <a href={`mailto:${empresa.correoVentas}`}>{empresa.correoVentas}</a>
              </div>
            </div>
            <div className={styles.infoItem}>
              <MapPin size={18} color="var(--accent)" />
              <div>
                <span className={styles.infoLabel}>Ubicación</span>
                <span>{empresa.ubicacion}</span>
              </div>
            </div>
            <div className={styles.infoItem}>
              <Clock size={18} color="var(--accent)" />
              <div>
                <span className={styles.infoLabel}>Horario</span>
                <span>{empresa.horario}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
