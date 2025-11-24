// // Hero.jsx
// import { Canvas } from "@react-three/fiber";
// import "./hero.css";
// import Speech from "./Speech";
// import { motion } from "motion/react";
// import Shape from "./Shape";
// import { Suspense } from "react";
// import { FaEnvelope, FaGithub, FaLinkedin, FaLayerGroup, FaCode, FaServer,FaPython } from "react-icons/fa";

// // ✅ Swiper Imports
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/autoplay";
// import { Autoplay } from "swiper/modules";

// const awardVariants = {
//   initial: {
//     x: -100,
//     opacity: 0,
//   },
//   animate: {
//     x: 0,
//     opacity: 1,
//     transition: {
//       duration: 1,
//       staggerChildren: 0.2,
//     },
//   },
// };

// const followVariants = {
//   initial: {
//     y: -100,
//     opacity: 0,
//   },
//   animate: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       duration: 1,
//       staggerChildren: 0.2,
//     },
//   },
// };

// const Hero = () => {
//   return (
//     <div className="hero">
//       <div className="hSection left">
//         {/* TITLE */}
//         <motion.h1
//           initial={{ y: -100, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="hTitle"
//         >
//           Hey There,
//           <br />
//           <span>I&apos;m Karanam Sreekar!</span>
//         </motion.h1>

//         {/* SCROLLING TITLES (Swiper Auto Scroll) */}
//         <motion.div variants={awardVariants} className="titleSwiper">
//           <Swiper
//             modules={[Autoplay]}
//             spaceBetween={0}
//             slidesPerView={1}
//             loop={true}
//             autoplay={{
//               delay: 2000,
//               disableOnInteraction: false,
//             }}
//           >
//             <SwiperSlide>Frontend Developer</SwiperSlide>
//             <SwiperSlide>Backend Developer</SwiperSlide>
//             <SwiperSlide>Full Stack Developer</SwiperSlide>
//             <SwiperSlide>Creative Coder</SwiperSlide>
//             <SwiperSlide>AI Enthusiast</SwiperSlide>
//             <SwiperSlide>UI/UX Developer</SwiperSlide>
//             <SwiperSlide>Problem Solver</SwiperSlide>
         
//           </Swiper>
//         </motion.div>

//         {/* AWARDS */}
//         <motion.div
//           variants={awardVariants}
//           initial="initial"
//           animate="animate"
//           className="awards"
//         >
//           <motion.p variants={awardVariants}>
//             Passionate about crafting interactive, scalable, and visually appealing web
//             applications with modern technologies.
//           </motion.p>
//           <motion.div variants={awardVariants} className="awardList">
//             <motion.div variants={awardVariants} className="awardIcon" title="MERN Stack">
//               <FaLayerGroup className="awardIconSvg" />
//               <span className="awardLabel">MERN Stack</span>
//             </motion.div>
//             <motion.div variants={awardVariants} className="awardIcon" title="Frontend">
//               <FaCode className="awardIconSvg" />
//               <span className="awardLabel">Frontend</span>
//             </motion.div>
//             <motion.div variants={awardVariants} className="awardIcon" title="Backend">
//               <FaServer className="awardIconSvg" />
//               <span className="awardLabel">Backend</span>
//             </motion.div>
//             <motion.div variants={awardVariants} className="awardIcon" title="Python Developer">
//              <FaPython className="awardIconSvg" />
//             <span className="awardLabel">Python Developer</span>
//             </motion.div>
//           </motion.div>
//         </motion.div>

//         {/* SCROLL SVG */}
//         <motion.a
//           animate={{ y: [0, 5], opacity: [0, 1, 0] }}
//           transition={{
//             repeat: Infinity,
//             duration: 4,
//             ease: "easeInOut",
//           }}
//           href="#services"
//           className="scroll"
//         >
//           <svg
//             width="50px"
//             height="50px"
//             viewBox="0 0 24 24"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M5 9C5 5.13401 8.13401 2 12 2C15.866 2 19 5.13401 19 9V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V9Z"
//               stroke="white"
//               strokeWidth="1"
//             />
//             <motion.path
//               animate={{ y: [0, 5] }}
//               transition={{
//                 repeat: Infinity,
//                 duration: 4,
//                 ease: "easeInOut",
//               }}
//               d="M12 5V8"
//               stroke="white"
//               strokeWidth="1"
//               strokeLinecap="round"
//             />
//           </svg>
//         </motion.a>
//       </div>

//       <div className="hSection right">
//         {/* SOCIAL ICONS */}
//         <motion.div
//           variants={followVariants}
//           initial="initial"
//           animate="animate"
//           className="follow"
//         >
//           <motion.a
//             variants={followVariants}
//             href="mailto:sreekar27@gmail.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="socialIconLink"
//             whileHover={{ scale: 1.1, rotate: 5 }}
//             whileTap={{ scale: 0.95 }}
//             animate={{
//               y: [0, -8, 0],
//               x: [0, 3, 0],
//               rotate: [0, 2, 0],
//             }}
//             transition={{
//               duration: 3,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 180,
//             }}
//           >
//             <FaEnvelope className="socialIcon" />
//             <span className="socialTooltip">Email</span>
//           </motion.a>
//           <motion.a
//             variants={followVariants}
//             href="https://github.com/sreekardev123"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="socialIconLink"
//             whileHover={{ scale: 1.1, rotate: -5 }}
//             whileTap={{ scale: 0.95 }}
//             animate={{
//               y: [0, -10, 0],
//               x: [0, -4, 0],
//               rotate: [0, -3, 0],
//             }}
//             transition={{
//               duration: 3.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 180,
//             }}
//           >
//             <FaGithub className="socialIcon" />
//             <span className="socialTooltip">GitHub</span>
//           </motion.a>
//           <motion.a
//             variants={followVariants}
//             href="https://www.linkedin.com/in/sreekar-karanam-aba368259"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="socialIconLink"
//             whileHover={{ scale: 1.1, rotate: 5 }}
//             whileTap={{ scale: 0.95 }}
//             animate={{
//               y: [0, -12, 0],
//               x: [0, 5, 0],
//               rotate: [0, 4, 0],
//             }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 182,
//             }}
//           >
//             <FaLinkedin className="socialIcon" />
//             <span className="socialTooltip">LinkedIn</span>
//           </motion.a>
//           <motion.div variants={followVariants} className="followTextContainer">
//             <div className="followText">FOLLOW ME</div>
//           </motion.div>
//         </motion.div>

//         {/* SPEECH BUBBLE */}
//         <Speech />

//         {/* CERTIFICATE */}
//         <motion.div
//           animate={{ opacity: [0, 1] }}
//           transition={{ duration: 1 }}
//           className="certificate"
//         >
//           <img src="/certificate.png" alt="" />
//           Iam CERTIFIED
//           <br />
//           PROFESSIONAL
//           <br />
//           Full Stack DEVELOPER
//         </motion.div>

//         {/* CONTACT BUTTON */}
//         <motion.a
//           href="#contact"
//           className="contactLink"
//           animate={{
//             x: [200, 0],
//             opacity: [0, 1],
//           }}
//           transition={{
//             duration: 2,
//           }}
//         >
//           <motion.div
//             className="contactButton"
//             animate={{ rotate: [0, 360] }}
//             transition={{
//               duration: 10,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//           >
//             <svg viewBox="0 0 200 200" width="150" height="150">
//               <circle cx="100" cy="100" r="90" fill="pink" />
//               <path
//                 id="innerCirclePath"
//                 fill="none"
//                 d="M 100,100 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
//               />
//               <text className="circleText">
//                 <textPath href="#innerCirclePath">Let&apos;s Connect •</textPath>
//               </text>
//               <text className="circleText">
//                 <textPath href="#innerCirclePath" startOffset="50%">
//                   Get In Touch •
//                 </textPath>
//               </text>
//             </svg>
//             <div className="arrow">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 24 24"
//                 width="50"
//                 height="50"
//                 fill="none"
//                 stroke="black"
//                 strokeWidth="2"
//               >
//                 <line x1="6" y1="18" x2="18" y2="6" />
//                 <polyline points="9 6 18 6 18 15" />
//               </svg>
//             </div>
//           </motion.div>
//         </motion.a>
//       </div>

//       {/* BACKGROUND 3D */}
//       <div className="bg">
//         <Canvas>
//           <Suspense fallback="loading...">
//             <Shape />
//           </Suspense>
//         </Canvas>
//         <div className="hImg">
//           <img src="/boy 1.png" alt="" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;



// Hero.jsx
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { motion } from "motion/react";
import { FaEnvelope, FaGithub, FaLinkedin, FaLayerGroup, FaCode, FaServer, FaPython } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Shape from "./Shape";
import Speech from "./Speech";
import "./hero.css";

// Animation variants
const awardVariants = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 1, staggerChildren: 0.2 } },
};
const followVariants = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 1, staggerChildren: 0.2 } },
};

const Hero = () => {
  return (
    <div className="hero">
      {/* LEFT SECTION */}
      <div className="hSection left">
        <motion.h1
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="hTitle"
        >
          Hey There,
          <br />
          <span>I&apos;m Karanam Sreekar!</span>
        </motion.h1>

        {/* Scrolling titles */}
        <motion.div variants={awardVariants} className="titleSwiper">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            loop
            autoplay={{ delay: 2000, disableOnInteraction: false }}
          >
            <SwiperSlide>Frontend Developer</SwiperSlide>
            <SwiperSlide>Backend Developer</SwiperSlide>
            <SwiperSlide>Full Stack Developer</SwiperSlide>
            <SwiperSlide>Creative Coder</SwiperSlide>
            <SwiperSlide>AI Enthusiast</SwiperSlide>
            <SwiperSlide>UI/UX Developer</SwiperSlide>
            <SwiperSlide>Problem Solver</SwiperSlide>
          </Swiper>
        </motion.div>

        {/* Awards */}
        <motion.div variants={awardVariants} initial="initial" animate="animate" className="awards">
          <motion.p variants={awardVariants}>
            Passionate about crafting interactive, scalable, and visually appealing web applications with modern
            technologies.
          </motion.p>
          <motion.div variants={awardVariants} className="awardList">
            <motion.div variants={awardVariants} className="awardIcon" title="MERN Stack">
              <FaLayerGroup className="awardIconSvg" />
              <span className="awardLabel">MERN Stack</span>
            </motion.div>
            <motion.div variants={awardVariants} className="awardIcon" title="Frontend">
              <FaCode className="awardIconSvg" />
              <span className="awardLabel">Frontend</span>
            </motion.div>
            <motion.div variants={awardVariants} className="awardIcon" title="Backend">
              <FaServer className="awardIconSvg" />
              <span className="awardLabel">Backend</span>
            </motion.div>
            <motion.div variants={awardVariants} className="awardIcon" title="Python Developer">
              <FaPython className="awardIconSvg" />
              <span className="awardLabel">Python Developer</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* RIGHT SECTION */}
      <div className="hSection right">
        {/* Social icons */}
        <motion.div variants={followVariants} initial="initial" animate="animate" className="follow">
          <motion.a
            href="mailto:sreekar27@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="socialIconLink"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -8, 0], x: [0, 3, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 180 }}
          >
            <FaEnvelope className="socialIcon" />
            <span className="socialTooltip">Email</span>
          </motion.a>
          <motion.a
            href="https://github.com/sreekardev123"
            target="_blank"
            rel="noopener noreferrer"
            className="socialIconLink"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -10, 0], x: [0, -4, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 180 }}
          >
            <FaGithub className="socialIcon" />
            <span className="socialTooltip">GitHub</span>
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/sreekar-karanam-aba368259"
            target="_blank"
            rel="noopener noreferrer"
            className="socialIconLink"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -12, 0], x: [0, 5, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 182 }}
          >
            <FaLinkedin className="socialIcon" />
            <span className="socialTooltip">LinkedIn</span>
          </motion.a>
          <div className="followTextContainer">
            <div className="followText">FOLLOW ME</div>
          </div>
        </motion.div>

        <Speech />

        <motion.div animate={{ opacity: [0, 1] }} transition={{ duration: 1 }} className="certificate">
          <img src="/certificate.png" alt="" />
          Iam CERTIFIED
          <br />
          PROFESSIONAL
          <br />
          Full Stack DEVELOPER
        </motion.div>
      </div>

      {/* 3D Shape + Boy overlay
      <div className="bg">
        3D Shape Canvas
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <Suspense fallback={null}>
            <Shape />
          </Suspense>
        </Canvas> */}
        <div className="bg">
  {/* 3D Shape Canvas */}
  <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
    <Suspense fallback={null}>
      <Shape />
    </Suspense>
  </Canvas>


        {/* Boy overlay on top */}
        {/* <motion.div
          className="boyOverlay"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <img src="/boy 1.png" alt="boy" />
          <div className="glow"></div>
        </motion.div> */}
         <motion.div
    className="boyOverlay"
    initial={{ y: 50, opacity: 0, scale: 0.85 }}
    animate={{ y: 0, opacity: 1, scale: 1 }}
    transition={{ duration: 1.5, ease: "easeOut" }}
  >
    <img src="/boy 1.png" alt="boy" />
    <div className="glow"></div>
  </motion.div>
      </div>
    </div>
  );
};

export default Hero;
