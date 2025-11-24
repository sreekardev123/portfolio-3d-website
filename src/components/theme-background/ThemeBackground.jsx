import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "../../theme/ThemeContext";
import StarsBackground from "../themes/StarsBackground";
import BubblesBackground from "../themes/BubblesBackground";
import ConstellationBackground from "../themes/ConstellationBackground";
import ParticlesLayer from "../themes/ParticlesLayer";
import SkyLayer from "../themes/SkyLayer";
import TwinkleLights from "../themes/TwinkleLights";
// import MetaballsJelly from "../themes/MetaballsJelly";
import "./theme-background.css";

const ThemeBackground = () => {
  const { theme } = useTheme();
  return (
    <div className="themeBackground">
      <Canvas camera={{ position: [0, 0, 12], fov: 60 }}>
        <Suspense fallback={null}>
          {/* <MetaballsJelly /> */}
          <SkyLayer />
          <ParticlesLayer />
          <TwinkleLights />
          {theme === "stars" ? (
            <StarsBackground />
          ) : theme === "bubbles" ? (
            <BubblesBackground count={80} />
          ) : theme === "constellation" ? (
            <ConstellationBackground />
          ) : null}
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ThemeBackground;


