import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import Catalogo from '../pages/Catalogo.jsx';
import ProductoDetalle from '../pages/ProductoDetalle.jsx';
import Contacto from '../pages/Contacto.jsx';
import Nosotros from '../pages/Nosotros.jsx';
import PropuestaDigital from '../pages/PropuestaDigital.jsx';
import NotFound from '../pages/NotFound.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/catalogo/:categoriaId" element={<Catalogo />} />
      <Route path="/producto/:productoId" element={<ProductoDetalle />} />
      <Route path="/nosotros" element={<Nosotros />} />
      <Route path="/propuesta-digital" element={<PropuestaDigital />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
