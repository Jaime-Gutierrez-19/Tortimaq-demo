import Nameplate from './Nameplate.jsx';
import styles from './SectionHeading.module.css';

export default function SectionHeading({ code, label, title, description, align = 'left' }) {
  return (
    <div className={styles.wrap} data-align={align}>
      <Nameplate code={code} label={label} />
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
