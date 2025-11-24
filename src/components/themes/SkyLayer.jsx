/* eslint-disable react/no-unknown-property */
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

// Simple moving gradient with subtle noise-like drift using sin/cos
const fragmentShader = `
  precision highp float;
  varying vec3 vWorldPosition;
  uniform float uTime;

  // pseudo noise from trig blending (cheap)
  float cheapNoise(vec3 p) {
    return sin(p.x)*0.5 + cos(p.y*1.3)*0.3 + sin(p.z*0.7)*0.2;
  }

  void main() {
    // Map height to a gradient
    float h = normalize(vWorldPosition).y * 0.5 + 0.5; // 0 bottom, 1 top

    // Base night gradient colors
    vec3 top = vec3(0.05, 0.02, 0.10);
    vec3 bottom = vec3(0.02, 0.0, 0.05);
    vec3 base = mix(bottom, top, h);

    // Moving band/aurora-ish drift
    vec3 p = normalize(vWorldPosition) * 3.0 + vec3(0.0, uTime*0.03, uTime*0.015);
    float n = cheapNoise(p);
    float band = smoothstep(0.1, 0.6, n);
    vec3 glow = vec3(0.1, 0.15, 0.35) * band * 0.6;

    gl_FragColor = vec4(base + glow, 1.0);
  }
`;

const SkyLayer = () => {
  const matRef = useRef();
  useFrame((_, dt) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += dt;
    }
  });
  return (
    <mesh scale={[200, 200, 200]}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.BackSide}
        uniforms={{ uTime: { value: 0 } }}
      />
    </mesh>
  );
};

export default SkyLayer;


