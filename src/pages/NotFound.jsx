import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', paddingBlock: '8rem' }}>
      <div className="container">
        <h1>404</h1>
        <p style={{ marginTop: '1rem' }}>La página que buscas no existe o fue movida.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
