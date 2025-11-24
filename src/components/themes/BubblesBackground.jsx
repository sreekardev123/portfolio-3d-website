/* eslint-disable react/no-unknown-property */
import { useMemo, useRef } from "react";
import { Instances, Instance, Environment } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

const NUM = 80;

const BubblesBackground = () => {
  const refs = useRef([]);
  const seeds = useMemo(() => new Array(NUM).fill(0).map(() => Math.random()), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    for (let i = 0; i < refs.current.length; i++) {
      const r = refs.current[i];
      if (!r) continue;
      const s = 0.5 + Math.sin(t * 0.9 + seeds[i] * 10) * 0.2;
      r.scale.setScalar(s);
      r.position.y = ((seeds[i] * 2 - 1) * 15 + (t * (0.3 + seeds[i])) % 30) - 15;
      r.position.x = (seeds[i] * 2 - 1) * 12 + Math.sin(t * (0.3 + seeds[i])) * 3;
      r.position.z = (seeds[i] * 2 - 1) * 12 + Math.cos(t * (0.25 + seeds[i])) * 3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <Environment preset="studio" />
      <Instances limit={NUM}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color="#c7e9ff"
          roughness={0}
          metalness={0}
          transmission={0.9}
          thickness={0.8}
          ior={1.2}
        />
        {seeds.map((s, i) => (
          <Instance key={i} ref={(el) => (refs.current[i] = el)} />
        ))}
      </Instances>
    </>
  );
};

export default BubblesBackground;


