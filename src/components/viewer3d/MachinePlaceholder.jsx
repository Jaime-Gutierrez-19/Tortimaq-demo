import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/*
  MODELOS PROCEDURALES DE REFERENCIA
  -----------------------------------
  Estos son "mock 3D": geometrías primitivas de three.js ensambladas para
  sugerir la silueta de cada línea de maquinaria mientras no exista un
  modelo real exportado desde SolidWorks.

  SIGUIENTE FASE — modelo real:
  1) Exportar el ensamble desde SolidWorks a .glb (recomendado) o .gltf,
     optimizando el número de triángulos (usar una malla de "visualización",
     no la de manufactura).
  2) Colocar el archivo en /public/models/nombre-equipo.glb
  3) Sustituir este componente por:
       import { useGLTF } from '@react-three/drei';
       const { scene } = useGLTF('/models/nombre-equipo.glb');
       return <primitive object={scene} />;
  4) drei se encarga de cachear y precargar con useGLTF.preload(...)

  El resto del Viewer3D (controles, luces, auto-rotación) no cambia.
*/

const METAL = '#8B8D8F';
const METAL_DARK = '#46464A';
const ACCENT = '#7A1F2B';

function Base({ width = 2.4, depth = 1, height = 0.9 }) {
  return (
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={METAL} metalness={0.6} roughness={0.35} />
    </mesh>
  );
}

function AccentBand({ y = 0.95, width = 2.42, depth = 1.02 }) {
  return (
    <mesh position={[0, y, 0]}>
      <boxGeometry args={[width, 0.12, depth]} />
      <meshStandardMaterial color={ACCENT} metalness={0.3} roughness={0.5} />
    </mesh>
  );
}

/** Línea automática: base larga + torre de cocción + banda superior */
function LineaAutomatica() {
  return (
    <group>
      <Base width={2.8} depth={1} height={0.8} />
      <AccentBand y={0.86} width={2.82} depth={1.02} />
      <mesh position={[-0.9, 1.35, 0]} castShadow>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshStandardMaterial color={METAL_DARK} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.6, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 1.5, 24]} />
        <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Formadora: base + rodillos laminadores */
function Formadora() {
  return (
    <group>
      <Base width={2.2} depth={0.9} height={0.75} />
      <AccentBand y={0.81} width={2.22} depth={0.92} />
      {[-0.5, 0, 0.5].map((x, i) => (
        <mesh key={i} position={[x, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.9, 24]} />
          <meshStandardMaterial color={METAL_DARK} metalness={0.65} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

/** Horno de tostada: base larga + túnel superior */
function HornoTostada() {
  return (
    <group>
      <Base width={3.2} depth={1} height={0.7} />
      <AccentBand y={0.76} width={3.22} depth={1.02} />
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 3, 32, 1, false, 0, Math.PI]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color={METAL} metalness={0.55} roughness={0.35} />
      </mesh>
    </group>
  );
}

/** Revolvedora: tolva + brazo doble */
function Revolvedora() {
  return (
    <group>
      <Base width={1.4} depth={1.2} height={0.6} />
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.75, 0.9, 24]} />
        <meshStandardMaterial color={METAL} metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.68, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.5, 16]} />
        <meshStandardMaterial color={ACCENT} metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Cabezal: bloque compacto + boquilla */
function Cabezal() {
  return (
    <group>
      <Base width={1.1} depth={1.1} height={0.9} />
      <AccentBand y={0.96} width={1.12} depth={1.12} />
      <mesh position={[0, 1.3, 0.4]} castShadow>
        <cylinderGeometry args={[0.18, 0.24, 0.5, 20]} />
        <meshStandardMaterial color={METAL_DARK} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Complementos: banda + rodillo de refacción */
function Complementos() {
  return (
    <group>
      <Base width={2} depth={0.8} height={0.4} />
      <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 1.6, 24]} />
        <meshStandardMaterial color={ACCENT} metalness={0.35} roughness={0.45} />
      </mesh>
    </group>
  );
}

const VARIANTS = {
  'linea-automatica': LineaAutomatica,
  formadora: Formadora,
  'horno-tostada': HornoTostada,
  revolvedora: Revolvedora,
  cabezal: Cabezal,
  complementos: Complementos,
};

export default function MachinePlaceholder({ variant = 'linea-automatica' }) {
  const groupRef = useRef();
  const Variant = VARIANTS[variant] || LineaAutomatica;

  useFrame((_, delta) => {
    // Ligera oscilación adicional para dar sensación de "pieza viva",
    // independiente de la auto-rotación de OrbitControls.
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(Date.now() / 1400) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      <Variant />
    </group>
  );
}
