import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { FaLaptopCode, FaBolt, FaHeart, FaBullseye } from "react-icons/fa";
import * as THREE from "three";
import "./About.css";

const profileImg = "/personalimg.png";
const resumeFile = "/Sreekar1-New-Resume.pdf";

export default function About() {
  const profileRef = useRef(null);
  const particlesRef = useRef(null);
  const githubButtonRef = useRef(null);
  const linkedinButtonRef = useRef(null);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resumeFile;
    link.download = "Karanam-Sreekar-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Enhanced Three.js effect on profile image with glow
  useEffect(() => {
    const container = profileRef.current;
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(260, 260);
    container.appendChild(renderer.domElement);

    const texture = new THREE.TextureLoader().load(profileImg);
    const geometry = new THREE.CircleGeometry(1, 64);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Add glow effect
    const glowGeometry = new THREE.CircleGeometry(1.1, 64);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x667eea,
      transparent: true,
      opacity: 0.3,
      side: THREE.BackSide
    });
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glowMesh);

    camera.position.z = 2;

    let direction = 1;
    const animate = () => {
      requestAnimationFrame(animate);
      mesh.rotation.y += 0.01 * direction;
      glowMesh.rotation.y += 0.01 * direction;
      if (mesh.rotation.y > Math.PI / 6) direction = -1;
      if (mesh.rotation.y < -Math.PI / 6) direction = 1;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Three.js floating particles background effect
  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.zIndex = "-1";
    renderer.domElement.style.pointerEvents = "none";

    camera.position.z = 5;

    // Create floating particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 150;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 20;
    }

    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x667eea,
      transparent: true,
      opacity: 0.6,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Floating geometric shapes
    const shapes = [];
    for (let i = 0; i < 8; i++) {
      const geometry = new THREE.IcosahedronGeometry(0.15, 0);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
        transparent: true,
        opacity: 0.4,
        wireframe: true,
      });
      const shape = new THREE.Mesh(geometry, material);
      shape.position.set(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );
      shape.userData = {
        speed: Math.random() * 0.02 + 0.01,
        rotationSpeed: Math.random() * 0.02 + 0.01,
      };
      scene.add(shape);
      shapes.push(shape);
    }

    const animate = () => {
      requestAnimationFrame(animate);

      // Rotate particles
      particlesMesh.rotation.y += 0.001;

      // Animate floating shapes
      shapes.forEach((shape, i) => {
        shape.rotation.x += shape.userData.rotationSpeed;
        shape.rotation.y += shape.userData.rotationSpeed;
        shape.position.y += Math.sin(Date.now() * 0.001 + i) * 0.01;
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Three.js glow effects for social buttons
  useEffect(() => {
    const buttons = [githubButtonRef, linkedinButtonRef];
    const cleanupFunctions = [];

    buttons.forEach((buttonRef, index) => {
      const container = buttonRef.current;
      if (!container) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(200, 60);
      container.appendChild(renderer.domElement);
      renderer.domElement.style.position = "absolute";
      renderer.domElement.style.top = "50%";
      renderer.domElement.style.left = "50%";
      renderer.domElement.style.transform = "translate(-50%, -50%)";
      renderer.domElement.style.zIndex = "-1";
      renderer.domElement.style.pointerEvents = "none";

      camera.position.z = 3;

      // Create glowing particles around button
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 30;
      const posArray = new Float32Array(particlesCount * 3);

      for (let i = 0; i < particlesCount * 3; i += 3) {
        const angle = (i / 3) * (Math.PI * 2 / particlesCount);
        const radius = 1.2 + Math.random() * 0.3;
        posArray[i] = Math.cos(angle) * radius;
        posArray[i + 1] = Math.sin(angle) * radius;
        posArray[i + 2] = (Math.random() - 0.5) * 0.5;
      }

      particlesGeometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.06,
        color: index === 0 ? 0x667eea : 0x764ba2,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
      });

      const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particlesMesh);

      // Add glowing ring
      const ringGeometry = new THREE.RingGeometry(1, 1.3, 64);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: index === 0 ? 0x667eea : 0x764ba2,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      scene.add(ring);

      let animationId;
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        particlesMesh.rotation.z += 0.003; // Slower rotation
        ring.rotation.z += 0.002; // Slower ring rotation
        particlesMesh.position.y = Math.sin(Date.now() * 0.0005 + index) * 0.05; // Subtle movement
        renderer.render(scene, camera);
      };
      animate();

      cleanupFunctions.push(() => {
        cancelAnimationFrame(animationId);
        if (container && renderer.domElement) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      });
    });

    return () => {
      cleanupFunctions.forEach(cleanup => cleanup());
    };
  }, []);

  return (
    <section id="about" className="aboutSection">
      <div ref={particlesRef} className="particlesBackground"></div>
      <div className="aboutContainer">
        {/* LEFT: IMAGE + Social Buttons */}
        <div className="aboutLeft">
          <div className="profileCard">
            <div ref={profileRef} className="profileImage"></div>
            <div className="socialButtons">
              <a
                href="https://github.com/sreekardev123"
                target="_blank"
                rel="noopener noreferrer"
                className="socialButton downloadButtonStyle socialButtonWithEffect"
                ref={githubButtonRef}
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sreekar-karanam-aba368259"
                target="_blank"
                rel="noopener noreferrer"
                className="socialButton downloadButtonStyle socialButtonWithEffect"
                ref={linkedinButtonRef}
              >
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: TEXT + Resume button */}
        <div className="aboutRight">
          <h2 className="aboutTitle">Turning Ideas into Interactive Digital Experiences</h2>
          <p className="aboutText">
            Hi, I&apos;m <strong>Karanam Sreekar</strong> 👋, a passionate <strong>Full Stack Developer</strong> with hands-on experience in creating dynamic and responsive web applications. I&apos;ve completed a 6-month internship at <strong>24hr7 Commerce Pvt Ltd</strong>, where I strengthened my skills in full-stack development and explored Three.js to build interactive 3D experiences 🌐. Alongside coding, I enjoy problem-solving 🧩 and continuously learning new technologies to deliver clean, efficient, and scalable solutions. My goal is to transform ideas into web experiences that are both functional and engaging.
          </p>
          {/* <p className="aboutEndLine">
            "Always building with passion, precision, and purpose — one line of code at a time".
          </p> */}
          <p className="aboutEndLine">
  <FaLaptopCode className="endIcon" /> Always building with{" "}
  <FaBolt className="endIcon" /> passion,{" "}
  <FaBullseye className="endIcon" /> precision, and{" "}
  <FaHeart className="endIcon" /> purpose — one line of code at a time.
</p>
          {/* <div className="sectionLabel">Simple & Professional</div> */}
          <div className="downloadButtonContainer">
            <button className="downloadButton" onClick={handleDownload}>
              <FaDownload /> Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
