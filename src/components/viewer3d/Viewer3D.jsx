import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, Html } from '@react-three/drei';
import { RotateCw, ZoomIn, Move3d } from 'lucide-react';
import MachinePlaceholder from './MachinePlaceholder.jsx';
import styles from './Viewer3D.module.css';

function Loader() {
  return (
    <Html center>
      <span className={styles.loaderTag}>Cargando modelo…</span>
    </Html>
  );
}

/**
 * Visor 3D interactivo para fichas de producto y home.
 * - Auto-rotación suave cuando el usuario no interactúa.
 * - Drag para orbitar, scroll/pinch para zoom (via OrbitControls).
 * - `variant` selecciona la geometría procedural de referencia
 *   (ver MachinePlaceholder.jsx para el mapeo a modelos reales .glb).
 */
export default function Viewer3D({ variant = 'linea-automatica', height = 460 }) {
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div className={styles.wrap} style={{ height }}>
      <Canvas
        shadows
        dpr={[1, 1.8]}
        camera={{ position: [3.2, 1.8, 3.6], fov: 38 }}
        onPointerDown={() => setAutoRotate(false)}
      >
        <color attach="background" args={['#f1efea']} />
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[4, 6, 3]}
          intensity={1.1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.35} color="#7A1F2B" />

        <Suspense fallback={<Loader />}>
          <MachinePlaceholder variant={variant} />
          <ContactShadows position={[0, -0.62, 0]} opacity={0.45} scale={6} blur={2.4} far={2} />
          <Environment preset="warehouse" />
        </Suspense>

        <OrbitControls
          makeDefault
          autoRotate={autoRotate}
          autoRotateSpeed={1.4}
          enablePan={false}
          minDistance={2.4}
          maxDistance={6}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.05}
        />
      </Canvas>

      <div className={styles.hint}>
        <span><Move3d size={14} /> Arrastra para orbitar</span>
        <span><ZoomIn size={14} /> Scroll para zoom</span>
        <button
          type="button"
          className={styles.resetBtn}
          onClick={() => setAutoRotate(true)}
        >
          <RotateCw size={14} /> Reanudar giro
        </button>
      </div>
    </div>
  );
}
