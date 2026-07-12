import SectionHeading from '../components/common/SectionHeading.jsx';
import styles from './Nosotros.module.css';

const hitos = [
  { anio: '1998', texto: 'Inicio de operaciones fabricando equipo de mezclado a la medida.' },
  { anio: '2007', texto: 'Primera línea automática completa para tortilla de maíz.' },
  { anio: '2015', texto: 'Ampliación de planta y desarrollo de línea de tostada de alta capacidad.' },
  { anio: 'Hoy', texto: 'Seis familias de producto y soporte técnico a nivel nacional.' },
];

export default function Nosotros() {
  return (
    <>
      <section className={`section ${styles.intro}`}>
        <div className="container">
          <SectionHeading
            code="EMP. 01"
            label="Nosotros"
            title="Ingeniería y manufactura mexicana"
            description="Diseñamos, fabricamos y damos soporte a maquinaria para la industria de la masa desde Jalisco, con clientes en distintas regiones del país."
          />
          <p className={styles.paragraph}>
            Contenido editable: aquí va la historia real de la empresa, misión,
            visión y valores. Esta demo usa texto de referencia relacionado con
            el giro de negocio para ilustrar cómo luciría la sección terminada.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading code="EMP. 02" label="Trayectoria" title="Línea de tiempo" />
          <div className={styles.timeline}>
            {hitos.map((h) => (
              <div key={h.anio} className={styles.hito}>
                <span className={styles.anio}>{h.anio}</span>
                <p>{h.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
