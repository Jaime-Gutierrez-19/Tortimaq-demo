import { Layers, Box, Gauge, Smartphone } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading.jsx';
import styles from './PropuestaDigital.module.css';

const puntos = [
  {
    icon: Layers,
    titulo: 'Catálogo estructurado',
    texto: 'Categorías y fichas técnicas consistentes, fáciles de mantener y de escalar a más productos.',
  },
  {
    icon: Box,
    titulo: 'Modelos 3D interactivos',
    texto: 'El cliente puede inspeccionar el equipo antes de cotizar, reduciendo dudas y visitas innecesarias.',
  },
  {
    icon: Gauge,
    titulo: 'Más rápido, más claro',
    texto: 'Sitio ligero, jerarquía visual clara y llamadas a la acción directas hacia cotización.',
  },
  {
    icon: Smartphone,
    titulo: '100% responsive',
    texto: 'Misma experiencia de calidad en celular, tablet y escritorio.',
  },
];

export default function PropuestaDigital() {
  return (
    <section className={`section ${styles.page}`}>
      <div className="container">
        <SectionHeading
          code="PROP. 01"
          label="Propuesta digital"
          title="De landing page a vitrina comercial"
          description="Esta demo es una propuesta interna para modernizar la presencia digital de la empresa, manteniendo el mismo giro de negocio y aprovechando los renders técnicos que ya se generan internamente."
        />

        <div className={styles.points}>
          {puntos.map(({ icon: Icon, titulo, texto }) => (
            <div key={titulo} className={styles.point}>
              <Icon size={22} color="var(--accent)" />
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          ))}
        </div>

        <div className={styles.roadmap}>
          <h3>Siguiente fase sugerida</h3>
          <ol>
            <li>Validar estructura de catálogo y categorías con el equipo comercial.</li>
            <li>Sustituir imágenes mock por fotografía/renders reales de producto.</li>
            <li>Exportar 2–3 modelos 3D reales desde SolidWorks (.glb) para las líneas insignia.</li>
            <li>Conectar el formulario de cotización a correo o CRM real.</li>
            <li>Definir dominio y desplegar en hosting (cPanel o alternativa moderna).</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
