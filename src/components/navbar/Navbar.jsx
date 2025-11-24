import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./navbar.css";
import { useTheme } from "../../theme/ThemeContext";
import { FaRegFilePdf } from "react-icons/fa";

const Navbar = () => {
  const [showNav, setShowNav] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const lastScrollY = useRef(0);
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY || 0;
      if (currentY > 50 && currentY > lastScrollY.current) setShowNav(true);
      else if (currentY < lastScrollY.current) setShowNav(false);
      else if (currentY <= 50) setShowNav(false);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Three.js Rotating Logo
  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    const container = document.getElementById("three-logo");
    renderer.setSize(55, 55);
    container.appendChild(renderer.domElement);
    const texture = new THREE.TextureLoader().load("/ks profile pic.png");
    const geometry = new THREE.CircleGeometry(0.9, 64);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    camera.position.z = 2;
    let direction = 1;
    const animate = () => {
      requestAnimationFrame(animate);
      mesh.rotation.y += 0.01 * direction;
      if (mesh.rotation.y > Math.PI / 6) direction = -1;
      if (mesh.rotation.y < -Math.PI / 6) direction = 1;
      renderer.render(scene, camera);
    };
    animate();
    return () => container.removeChild(renderer.domElement);
  }, []);

  // Color Cycle
  const colors = ["#e74c3c","#8e44ad","#3498db","#27ae60","#f1c40f","#e67e22","#1abc9c"];
  const [colorIndex, setColorIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex(prev => (prev + 1) % colors.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if(section) section.scrollIntoView({ behavior: "smooth" });
    setMobileNavOpen(false); // close mobile nav after clicking
  };

  return (
    <header className={`nav ${showNav ? "show" : "hide"} ${theme}`}>
      <div className="navInner">
        <div className="brand" style={{color: colors[colorIndex]}}>
          <div id="three-logo" className="logo"></div>
          <span className="brandName">Karanam Sreekar</span>
        </div>
        <nav className={`links ${mobileNavOpen ? "mobileOpen" : ""}`}>
          <a href="#home" onClick={() => handleScroll("home")}>Home</a>
          <a href="#about" onClick={() => handleScroll("about")}>About</a>
          <a href="#services" onClick={() => handleScroll("services")}>Services</a>
          <a href="#skills" onClick={() => handleScroll("skills")}>Skills</a>
          <a href="#projects" onClick={() => handleScroll("projects")}>Projects</a>
          <a href="#contact" onClick={() => handleScroll("contact")}>Contact</a>
        </nav>
        <div className="rightControls">
          <button className="themeToggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
          <a
            href="/Sreekar1-New-Resume.pdf"
            className="downloadCvNavButton"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaRegFilePdf style={{marginRight: 7, fontSize: 18}} /> Download CV
          </a>
          <div className={`hamburger ${mobileNavOpen ? "open" : ""}`} onClick={() => setMobileNavOpen(!mobileNavOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
