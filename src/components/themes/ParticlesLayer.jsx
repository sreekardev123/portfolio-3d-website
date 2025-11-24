import { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";

const ParticlesLayer = () => {
  const positions = useMemo(() => {
    const count = 4000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 300;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 300;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 300;
    }
    return arr;
  }, []);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial size={0.4} sizeAttenuation transparent depthWrite={false} color="#ffffff" />
    </Points>
  );
};

export default ParticlesLayer;


