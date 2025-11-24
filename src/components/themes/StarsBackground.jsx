import { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

const StarsBackground = () => {
  const positions = useMemo(() => {
    const p = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const r = 200;
      p[i * 3 + 0] = (Math.random() - 0.5) * r;
      p[i * 3 + 1] = (Math.random() - 0.5) * r;
      p[i * 3 + 2] = (Math.random() - 0.5) * r;
    }
    return p;
  }, []);

  return (
    <Points positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        size={0.6}
        sizeAttenuation
        depthWrite={false}
        color={new THREE.Color("white")}
      />
    </Points>
  );
};

export default StarsBackground;


