import { useMemo } from "react";
import { Line } from "@react-three/drei";

const COUNT = 180;
const RADIUS = 12;
const LINK_DIST = 4.2;

const ConstellationBackground = () => {
  const points = useMemo(() => {
    return new Array(COUNT).fill(0).map(() => [
      (Math.random() - 0.5) * RADIUS * 2,
      (Math.random() - 0.5) * RADIUS * 2,
      (Math.random() - 0.5) * RADIUS * 2,
    ]);
  }, []);

  const lines = useMemo(() => {
    const pairs = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];
        const dx = a[0] - b[0];
        const dy = a[1] - b[1];
        const dz = a[2] - b[2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < LINK_DIST) pairs.push([a, b, d]);
      }
    }
    return pairs;
  }, [points]);

  return (
    <>
      <ambientLight intensity={0.3} />
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
      {lines.map(([a, b, d], i) => (
        <Line key={i} points={[a, b]} color="#88aaff" lineWidth={1} transparent opacity={Math.max(0.2, 1 - d / LINK_DIST)} />
      ))}
    </>
  );
};

export default ConstellationBackground;


