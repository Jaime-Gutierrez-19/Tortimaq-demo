import styles from './Nameplate.module.css';

/**
 * Elemento de firma visual del sitio: emula una placa de identificación
 * remachada de maquinaria industrial. Se usa como "eyebrow" en cada
 * sección para reforzar el lenguaje visual de ingeniería y precisión.
 *
 * @param {string} code  Código estilo modelo, ej. "SEC. 01" o "REF. TR-450"
 * @param {string} label Texto de la etiqueta, ej. "Catálogo de línea"
 */
export default function Nameplate({ code, label }) {
  return (
    <div className={styles.plate}>
      {code && <span className={styles.code}>{code}</span>}
      <span className={styles.label}>{label}</span>
    </div>
  );
}
