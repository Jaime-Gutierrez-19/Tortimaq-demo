import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { empresa } from '../../data/empresa.js';
import styles from './ContactForm.module.css';

const initialState = {
  nombre: '',
  empresa: '',
  telefono: '',
  email: '',
  tipoMaquinaria: empresa.tiposMaquinaria[0],
  mensaje: '',
};

function validar(values) {
  const errores = {};
  if (!values.nombre.trim()) errores.nombre = 'Ingresa tu nombre.';
  if (!values.telefono.trim()) {
    errores.telefono = 'Ingresa un teléfono de contacto.';
  } else if (!/^[0-9()+\-\s]{7,}$/.test(values.telefono.trim())) {
    errores.telefono = 'Revisa el formato del teléfono.';
  }
  if (!values.email.trim()) {
    errores.email = 'Ingresa un correo electrónico.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errores.email = 'El correo no parece válido.';
  }
  if (!values.mensaje.trim()) errores.mensaje = 'Cuéntanos brevemente qué necesitas.';
  return errores;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const erroresValidacion = validar(values);
    setErrores(erroresValidacion);
    if (Object.keys(erroresValidacion).length === 0) {
      // Demo: no hay backend real. En producción, aquí se conecta a un
      // endpoint propio, un CRM o un servicio de envío de correo.
      console.log('Cotización solicitada (mock):', values);
      setEnviado(true);
    }
  }

  if (enviado) {
    return (
      <div className={styles.success}>
        <CheckCircle2 size={40} color="var(--accent)" />
        <h3>Solicitud recibida</h3>
        <p>
          Gracias, {values.nombre.split(' ')[0]}. Este es un formulario de
          demostración: en el sitio final, tu solicitud llegaría directo al
          equipo de ventas por correo y/o CRM.
        </p>
        <button type="button" className="btn btn-secondary" onClick={() => { setValues(initialState); setEnviado(false); }}>
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Nombre completo *</span>
          <input name="nombre" value={values.nombre} onChange={handleChange} placeholder="Ej. Ana Torres" />
          {errores.nombre && <em className={styles.error}>{errores.nombre}</em>}
        </label>
        <label className={styles.field}>
          <span>Empresa</span>
          <input name="empresa" value={values.empresa} onChange={handleChange} placeholder="Nombre de tu empresa" />
        </label>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span>Teléfono *</span>
          <input name="telefono" value={values.telefono} onChange={handleChange} placeholder="33 0000 0000" />
          {errores.telefono && <em className={styles.error}>{errores.telefono}</em>}
        </label>
        <label className={styles.field}>
          <span>Correo electrónico *</span>
          <input name="email" type="email" value={values.email} onChange={handleChange} placeholder="tucorreo@empresa.com" />
          {errores.email && <em className={styles.error}>{errores.email}</em>}
        </label>
      </div>

      <label className={styles.field}>
        <span>Tipo de maquinaria de interés</span>
        <select name="tipoMaquinaria" value={values.tipoMaquinaria} onChange={handleChange}>
          {empresa.tiposMaquinaria.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Cuéntanos qué necesitas *</span>
        <textarea
          name="mensaje"
          rows={5}
          value={values.mensaje}
          onChange={handleChange}
          placeholder="Capacidad requerida, uso previsto, ubicación de la planta, etc."
        />
        {errores.mensaje && <em className={styles.error}>{errores.mensaje}</em>}
      </label>

      <button type="submit" className={`btn btn-primary ${styles.submit}`}>
        Enviar solicitud <Send size={16} />
      </button>
      <p className={styles.disclaimer}>
        Formulario de demostración: los datos no se envían a ningún servidor real.
      </p>
    </form>
  );
}
