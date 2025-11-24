// /* eslint-disable react/no-unknown-property */
// import { useRef } from "react";
// import { useFrame } from "@react-three/fiber";
// import * as THREE from "three";

// const vertexShader = `
//   varying vec2 vUv;
//   void main() {
//     vUv = uv;
//     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//   }
// `;

// const fragmentShader = `
//   varying vec2 vUv;
//   uniform float uTime;
//   // Ball count
//   #define BALLS 7
//   // Each ball has: x, y, r, speed, phase, yMove
//   uniform vec3 uCenters[BALLS];
//   uniform float uRadii[BALLS];
//   uniform float uSpeeds[BALLS];
//   uniform float uPhases[BALLS];
//   uniform float uYMoves[BALLS];

//   float metaballField(vec2 p) {
//     float f = 0.0;
//     for (int i = 0; i < BALLS; i++) {
//       float x = uCenters[i].x + sin(uTime*uSpeeds[i] + uPhases[i]) * 0.24;
//       float y = uCenters[i].y + cos(uTime*uSpeeds[i] + uPhases[i])*uYMoves[i];
//       float r = uRadii[i];
//       float dist = length(p - vec2(x, y));
//       f += r*r/(dist*dist+0.04); // soft field, large at center
//     }
//     return f;
//   }

//   void main() {
//     // Make the blobby area occupy central uv zone
//     vec2 p = vUv*2.0 - 1.0;
//     float field = metaballField(p);

//     // Soft threshold: values 0.95-1.1 are edge, >1 is inside
//     float mask = smoothstep(0.95, 1.08, field);
//     float edge = smoothstep(1.06, 1.1, field) - smoothstep(1.1,1.12,field);
    
//     // Coloring: base with a soft blue/violet highlight
//     vec3 base = mix(vec3(0.85,0.9,1.0), vec3(0.4,0.5,1.0), p.y*0.45+0.5);
//     vec3 inner = base + 0.29*vec3(0.3,0.7,1.2);
//     vec3 glow = mix(base, inner, mask) + edge*vec3(0.65,0.85,1.8);
//     float alpha = mask*0.75 + edge*0.6;
    
//     gl_FragColor = vec4(glow, alpha);
//     if (field < 0.84) discard; // background is clear, jelly is soft
//   }
// `;

// const metaDefaults = {
//   centers: [
//     [0.0, 0.0, 0],
//     [0.45, 0.2, 0],
//     [-0.34, 0.22, 0],
//     [-0.13,-0.32, 0],
//     [0.24,-0.36, 0],
//     [0.7, -0.15, 0],
//     [-0.7,-0.25, 0],
//   ],
//   radii: [0.36, 0.22, 0.23, 0.18, 0.2, 0.13, 0.13],
//   speeds: [1.2, 1.0, 1.35, 0.86, 0.99, 1.44, 0.82],
//   phases:[0.1,0.2,1.4,2.0,2.7,3.1,0.5],
//   yMoves: [0.7,0.8,0.5,0.55,0.6,0.3,0.32],
// };

// const MetaballsJelly = () => {
//   const meshRef = useRef();
//   const matRef = useRef();
//   // Prepare uniforms
//   const centers = metaDefaults.centers.map(x=>new THREE.Vector3(...x));
//   useFrame((_, dt) => {
//     if(matRef.current) {
//       matRef.current.uniforms.uTime.value += dt;
//     }
//   });
//   return (
//     <mesh ref={meshRef} position={[0, 0, 0]} scale={[12, 6.8, 1]}>
//       <planeGeometry args={[2, 2, 128, 128]} />
//       <shaderMaterial
//         ref={matRef}
//         vertexShader={vertexShader}
//         fragmentShader={fragmentShader}
//         transparent
//         depthWrite={false}
//         uniforms={
//           uTime: { value: 0 },
//           uCenters: { value: centers },
//           uRadii: { value: metaDefaults.radii },
//           uSpeeds: { value: metaDefaults.speeds },
//           uPhases: { value: metaDefaults.phases },
//           uYMoves: { value: metaDefaults.yMoves },
//         }
//       />
//     </mesh>
//   );
// };

// export default MetaballsJelly;
