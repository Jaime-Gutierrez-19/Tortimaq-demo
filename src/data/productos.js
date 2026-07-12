// Datos mock — EDITABLE
// "modelo3d" es un identificador usado por Viewer3D para elegir la geometría
// procedural de referencia. Cuando exista un modelo real (.glb/.gltf exportado
// desde SolidWorks), reemplazar por la ruta del archivo — ver comentario en
// components/viewer3d/Viewer3D.jsx.
export const productos = [
  {
    id: 'tr-450',
    nombre: 'Línea Automática TR-450',
    categoria: 'tortilla-maiz',
    modelo3d: 'linea-automatica',
    resumen: 'Línea automática de alta capacidad para tortilla de maíz, con control de temperatura por zona.',
    imagenPrincipal: '/assets/productos/tr-450-01.jpg',
    galeria: ['/assets/productos/tr-450-01.jpg', '/assets/productos/tr-450-02.jpg', '/assets/productos/tr-450-03.jpg'],
    beneficios: [
      'Producción continua de hasta 450 kg/h',
      'Control digital de temperatura por zona de cocción',
      'Estructura en acero inoxidable grado alimenticio',
      'Bajo mantenimiento y refacciones disponibles en México',
    ],
    fichaTecnica: [
      { label: 'Capacidad', valor: '450 kg/h' },
      { label: 'Potencia instalada', valor: '18.5 kW' },
      { label: 'Dimensiones', valor: '5.2 × 1.1 × 1.6 m' },
      { label: 'Peso aproximado', valor: '1,850 kg' },
      { label: 'Material de contacto', valor: 'Acero inoxidable 304' },
      { label: 'Alimentación eléctrica', valor: '3F / 220V / 60Hz' },
    ],
  },
  {
    id: 'th-220',
    nombre: 'Formadora TH-220',
    categoria: 'tortilla-harina',
    modelo3d: 'formadora',
    resumen: 'Formadora y horno para tortilla de harina con laminado de precisión.',
    imagenPrincipal: '/assets/productos/th-220-01.jpg',
    galeria: ['/assets/productos/th-220-01.jpg', '/assets/productos/th-220-02.jpg'],
    beneficios: [
      'Laminado uniforme sin desgarres de masa',
      'Ajuste de grosor por panel de control',
      'Diseño compacto para plantas de espacio reducido',
    ],
    fichaTecnica: [
      { label: 'Capacidad', valor: '220 kg/h' },
      { label: 'Potencia instalada', valor: '11 kW' },
      { label: 'Dimensiones', valor: '3.4 × 0.95 × 1.5 m' },
      { label: 'Peso aproximado', valor: '980 kg' },
      { label: 'Material de contacto', valor: 'Acero inoxidable 304' },
      { label: 'Alimentación eléctrica', valor: '3F / 220V / 60Hz' },
    ],
  },
  {
    id: 'ht-300',
    nombre: 'Horno de Tostada HT-300',
    categoria: 'tostada',
    modelo3d: 'horno-tostada',
    resumen: 'Horno de banda continua diseñado para tostado uniforme a gran escala.',
    imagenPrincipal: '/assets/productos/ht-300-01.jpg',
    galeria: ['/assets/productos/ht-300-01.jpg', '/assets/productos/ht-300-02.jpg'],
    beneficios: [
      'Banda de malla de acero inoxidable de alta durabilidad',
      'Quemadores de alta eficiencia con control de flama',
      'Distribución uniforme de calor en toda la banda',
    ],
    fichaTecnica: [
      { label: 'Capacidad', valor: '300 kg/h' },
      { label: 'Combustible', valor: 'Gas LP / Gas natural' },
      { label: 'Dimensiones', valor: '6.8 × 1.2 × 1.7 m' },
      { label: 'Peso aproximado', valor: '2,300 kg' },
      { label: 'Material de contacto', valor: 'Acero inoxidable 304' },
    ],
  },
  {
    id: 'rv-150',
    nombre: 'Revolvedora RV-150',
    categoria: 'revolvedoras',
    modelo3d: 'revolvedora',
    resumen: 'Revolvedora de masa de doble brazo para mezclado homogéneo por lote.',
    imagenPrincipal: '/assets/productos/rv-150-01.jpg',
    galeria: ['/assets/productos/rv-150-01.jpg'],
    beneficios: [
      'Doble brazo espiral para mezclado homogéneo',
      'Tolva basculante para descarga rápida',
      'Motorreductor de bajo mantenimiento',
    ],
    fichaTecnica: [
      { label: 'Capacidad por lote', valor: '150 kg' },
      { label: 'Potencia instalada', valor: '7.5 kW' },
      { label: 'Dimensiones', valor: '1.6 × 1.1 × 1.4 m' },
      { label: 'Peso aproximado', valor: '620 kg' },
    ],
  },
  {
    id: 'cb-100',
    nombre: 'Cabezal de Precisión CB-100',
    categoria: 'prensas-cabezales',
    modelo3d: 'cabezal',
    resumen: 'Cabezal formador de precisión para peso y grosor constante de la pieza de masa.',
    imagenPrincipal: '/assets/productos/cb-100-01.jpg',
    galeria: ['/assets/productos/cb-100-01.jpg'],
    beneficios: [
      'Formado de peso constante pieza a pieza',
      'Ajuste fino sin herramientas especiales',
      'Compatible con líneas TR y TH existentes',
    ],
    fichaTecnica: [
      { label: 'Peso de pieza', valor: '18–34 g' },
      { label: 'Ciclos', valor: 'Hasta 3,600 pzas/h' },
      { label: 'Material', valor: 'Acero inoxidable + bronce técnico' },
    ],
  },
  {
    id: 'kit-refacciones',
    nombre: 'Kit de Complementos Estándar',
    categoria: 'complementos',
    modelo3d: 'complementos',
    resumen: 'Bandas, quemadores y refacciones de desgaste para mantenimiento preventivo.',
    imagenPrincipal: '/assets/productos/kit-01.jpg',
    galeria: ['/assets/productos/kit-01.jpg'],
    beneficios: [
      'Disponibilidad inmediata en almacén Zapopan',
      'Compatible con la mayoría de líneas instaladas',
      'Reduce tiempos muertos de producción',
    ],
    fichaTecnica: [
      { label: 'Contenido', valor: 'Banda + quemador + juego de sellos' },
      { label: 'Compatibilidad', valor: 'Líneas TR / TH serie 2018+' },
    ],
  },
];

export function getProductoPorId(id) {
  return productos.find((p) => p.id === id);
}

export function getProductosPorCategoria(categoriaId) {
  return productos.filter((p) => p.categoria === categoriaId);
}
