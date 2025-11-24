// /* eslint-disable react/no-unknown-property */
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Html, Environment, OrbitControls } from "@react-three/drei";
// import { Suspense, useMemo, useRef } from "react";
// import "./skills.css";
// import { FaHtml5, FaCss3Alt, FaReact, FaNode, FaGitAlt, FaGithub } from "react-icons/fa";
// import { SiJavascript, SiBootstrap, SiTailwindcss, SiExpress, SiMysql, SiNextdotjs, SiThreedotjs } from "react-icons/si";

// const SKILLS = [
//   { key: "HTML", Icon: FaHtml5, color: "#E34F26" },
//   { key: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
//   { key: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
//   { key: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
//   { key: "Tailwind", Icon: SiTailwindcss, color: "#38BDF8" },
//   { key: "React", Icon: FaReact, color: "#61DAFB" },
//   { key: "Node.js", Icon: FaNode, color: "#68A063" },
//   { key: "Express", Icon: SiExpress, color: "#FFFFFF" },
//   { key: "MySQL", Icon: SiMysql, color: "#4479A1" },
//   { key: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
//   { key: "Three.js", Icon: SiThreedotjs, color: "#FFFFFF" },
//   { key: "Git", Icon: FaGitAlt, color: "#F1502F" },
//   { key: "GitHub", Icon: FaGithub, color: "#FFFFFF" },
// ];

// const Ring = () => {
//   const itemRefs = useRef([]);
//   const targetScalesRef = useRef([]);
//   const baseAngles = useMemo(
//     () => SKILLS.map((_, i) => (i / SKILLS.length) * Math.PI * 2),
//     []
//   );
//   const radius = 4.2; // wider ring
//   const depth = 1.6; // front/back movement to avoid center hiding

//   useFrame(({ clock }) => {
//     const t = clock.getElapsedTime();
//     const rot = Math.sin(t * 0.22) * (Math.PI / 2); // slower ±90°
//     for (let i = 0; i < itemRefs.current.length; i++) {
//       const ref = itemRefs.current[i];
//       if (!ref) continue;
//       const ang = baseAngles[i] + rot;
//       const x = Math.cos(ang) * radius;
//       const y = Math.sin(ang) * radius;
//       const z = Math.cos(ang) * depth; // push forward when at front
//       ref.position.set(x, y, z);
//       ref.rotation.set(0, 0, -ang);

//       const proximity = (1 + Math.cos(ang)) * 0.5; // 0 back -> 1 front
//       const targetScale = 0.8 + 0.4 * proximity;
//       targetScalesRef.current[i] = targetScale;
//       const current = ref.scale.x;
//       const eased = current + (targetScale - current) * 0.15; // ease in/out
//       ref.scale.setScalar(eased);
//     }
//   });

//   return (
//     <group>
//       {SKILLS.map((s, i) => (
//         <group key={s.key} ref={(el) => (itemRefs.current[i] = el)}>
//           <Html center transform sprite distanceFactor={10}>
//             <div className="skillIcon" style={{ color: s.color }}>
//               <s.Icon />
//             </div>
//           </Html>
//         </group>
//       ))}
//     </group>
//   );
// };

// const SkillsCanvas = () => {
//   return (
//     <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
//       <Suspense fallback={null}>
//         <ambientLight intensity={0.7} />
//         <Environment preset="city" />
//         <group position={[0, 0, 0]}>
//           <Ring />
//         </group>
//         <OrbitControls enablePan={false} enableZoom={false} autoRotate={false} />
//       </Suspense>
//     </Canvas>
//   );
// };

// const Skills = () => {
//   return (
//     <div className="skillsSection">
//       <h2 className="skillsTitle">Skills</h2>
//       <div className="skillsCanvas">
//         <SkillsCanvas />
//       </div>
//     </div>
//   );
// };

// export default Skills;



/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import "./skills.css";
import { FaHtml5, FaCss3Alt, FaReact, FaNode, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiJavascript, SiBootstrap, SiTailwindcss, SiExpress, SiMysql, SiNextdotjs, SiThreedotjs } from "react-icons/si";

const SKILLS = [
  { key: "HTML", Icon: FaHtml5, color: "#E34F26" },
  { key: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
  { key: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { key: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
  { key: "Tailwind", Icon: SiTailwindcss, color: "#38BDF8" },
  { key: "React", Icon: FaReact, color: "#61DAFB" },
  { key: "Node.js", Icon: FaNode, color: "#68A063" },
  { key: "Express", Icon: SiExpress, color: "#FFFFFF" },
  { key: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { key: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { key: "Three.js", Icon: SiThreedotjs, color: "#FFFFFF" },
  { key: "Git", Icon: FaGitAlt, color: "#F1502F" },
  { key: "GitHub", Icon: FaGithub, color: "#FFFFFF" },
];

const Ring = () => {
  const itemRefs = useRef([]);
  const lightsRef = useRef([]);
  const baseAngles = useMemo(
    () => SKILLS.map((_, i) => (i / SKILLS.length) * Math.PI * 2),
    []
  );

  const radius = 4.5;
  const depth = 2;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const rot = t * 0.25; // smooth rotation

    for (let i = 0; i < itemRefs.current.length; i++) {
      const ref = itemRefs.current[i];
      const light = lightsRef.current[i];
      if (!ref || !light) continue;

      const ang = baseAngles[i] + rot;
      const x = Math.cos(ang) * radius;
      const y = Math.sin(ang) * radius * 0.5;
      const z = Math.sin(ang) * depth;

      // Update position & rotation
      ref.position.set(x, y, z);
      ref.rotation.set(0, 0, -ang);

      // Ease in/out scale
      const proximity = (z + depth) / (2 * depth);
      const targetScale = 0.8 + 0.6 * proximity;
      const current = ref.scale.x;
      const eased = current + (targetScale - current) * 0.08;
      ref.scale.setScalar(eased);

      // Dynamic glowing effect
      const glowIntensity = 0.5 + 0.5 * Math.sin(t * 2 + i); // soft blinking
      light.intensity = glowIntensity;
      light.position.set(x, y, z + 0.5);
    }
  });

  return (
    <group>
      {SKILLS.map((s, i) => (
        <group key={s.key} ref={(el) => (itemRefs.current[i] = el)}>
          {/* Soft halo glow around icon */}
          <pointLight
            ref={(el) => (lightsRef.current[i] = el)}
            color={s.color}
            intensity={0.5}
            distance={3.5}
            decay={2}
          />
          <Html center transform sprite distanceFactor={10}>
            <div className="skillIcon" style={{ color: s.color, textShadow: `0 0 15px ${s.color}, 0 0 30px ${s.color}` }}>
              <s.Icon />
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
};

const SkillsCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 55 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <Ring />
        <Environment preset="sunset" />
        <OrbitControls enablePan={false} enableZoom={false} autoRotate={false} />
      </Suspense>
    </Canvas>
  );
};

const Skills = () => {
  return (
    <div className="skillsSection">
      <h2 className="skillsTitle">Skills</h2>
      <div className="skillsCanvas">
        <SkillsCanvas />
      </div>
    </div>
  );
};

export default Skills;
