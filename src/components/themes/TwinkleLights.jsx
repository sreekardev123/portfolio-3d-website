/* eslint-disable react/no-unknown-property */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

const TwinkleLights = ({ count = 20, radius = 80 }) => {
  const lights = useRef([]);
  const seeds = useMemo(() => new Array(count).fill(0).map(() => Math.random()), [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    for (let i = 0; i < lights.current.length; i++) {
      const l = lights.current[i];
      if (!l) continue;
      const s = seeds[i];
      l.intensity = 0.2 + 0.8 * Math.max(0.0, Math.sin(t * (0.6 + s) + s * 10.0));
    }
  });

  const positions = useMemo(() => {
    return new Array(count).fill(0).map(() => [
      (Math.random() - 0.5) * radius * 2,
      (Math.random() - 0.5) * radius * 2,
      (Math.random() - 0.5) * radius * 2,
    ]);
  }, [count, radius]);

  return positions.map((p, i) => (
    <pointLight
      key={i}
      ref={(el) => (lights.current[i] = el)}
      color={"#88aaff"}
      position={p}
      distance={30}
      decay={2}
      intensity={0}
    />
  ));
};

export default TwinkleLights;


