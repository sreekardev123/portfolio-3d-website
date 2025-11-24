import { useEffect, useRef, useState } from "react";
import "./Project.css";
import { motion, useInView, useScroll, useTransform } from "motion/react";

const items = [
  {
    id: 1,
    img: "https://tint.creativemarket.com/2IOH7zYs2-d55ZWX6zcbhgXChvkXIMZHmVXiLYV18GE/width:1200/height:800/gravity:nowe/rt:fill-down/el:1/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzU0MDUvNTQwNTkvNTQwNTk2OTUvdjJfZGVzaWducG9ydGZvbGlvLXRlbXBsYXRlLXR5cGVmb29sLXByb21vdGlvbmFsLW8uanBnIzE3NTQzOTI3Njc?1754392767",
    title: "3D Animated Portfolio Website",
    desc: "Showcase of my skills and projects with interactive 3D animations and smooth transitions. Includes animated sections, dynamic 3D models, and responsive layouts that adapt to all devices. Designed to provide an engaging, modern, and visually appealing browsing experience.",
    link: "/",
    
  },
  {
    id: 2,
    img: "https://static.vecteezy.com/system/resources/previews/047/783/355/non_2x/an-illustration-depicting-a-team-of-four-people-working-together-on-a-digital-marketing-project-with-a-large-computer-screen-displaying-data-and-graphs-free-vector.jpg",
    title: "Digital Marketing Service Platform",
    desc: "A full-stack platform for digital marketing services with secure user authentication and comprehensive service management. Features analytics dashboards, reporting tools, and integrated payment processing for seamless operations. Optimized for performance, scalability, and excellent user experience across devices.",
    link: "/",
  },
  {
    id: 3,
    img: "https://mir-s3-cdn-cf.behance.net/projects/404/0d6de1236031937.Y3JvcCw2MTM2LDQ4MDAsMTM2LDA.jpg",
    title: "Full Stack Landing Page",
    desc: "A responsive landing page built for startups and small businesses with professional UI design. Includes dynamic content sections, lead capture forms, and backend integration for efficient data management. Optimized for fast performance, accessibility, and search engine visibility.",
    link: "/",
  },
  {
    id: 4,
    img: "https://t3.ftcdn.net/jpg/14/76/38/04/240_F_1476380410_xeAfVFomNYhEVco4odTc4FykMyhuovQR.jpg",
    title: "AI-Powered Business Chatbot",
    desc: "An intelligent AI chatbot designed to efficiently handle business queries and assist users in real time. Supports dynamic form interactions, voice integration, and AI-driven smart responses for seamless communication. Ideal for enhancing customer engagement, support automation, and user satisfaction.",
    link: "/",
  },
  {
    id: 5,
    img: "https://static0.howtogeekimages.com/wordpress/wp-content/uploads/2025/02/netflix-logo-with-some-netflix-shows-in-the-background-1.jpg?w=1600&h=900&fit=crop",
    title: "Netflix Clone",
    desc: "A fully responsive Netflix clone that replicates modern streaming platform features for browsing movies and trailers. Includes smooth animations, sliders, search functionality, and dynamic content fetched from APIs. Designed to deliver an engaging user experience with intuitive navigation and visually appealing layouts.",
    link: "/",
  },
  // {
  //   id: 6,
  //   img: "https://www.wpressblog.com/wp-content/uploads/2025/02/Leonardo-AI-1024x487.webp",
  //   title: "AI Image Generator",
  //   desc: "An interactive application that generates images from text prompts using Hugging Face AI models. Fully frontend-based with real-time rendering, allowing users to experiment with AI-powered creativity. Designed to provide an intuitive, fast, and visually appealing experience for creating digital artwork.",
  //   link: "/",
  // },
  // {
  //   id: 7,
  //   img: "https://ai47labs.com/wp-content/uploads/2025/11/master-openai-sora-prompts-create-stunning-videos-like-a-pro-featured.jpg",
  //   title: "Typing Master Game",
  //   desc: "An engaging typing game designed to improve typing speed and accuracy with real-time performance feedback. Includes multiple difficulty levels, scoring system, and detailed progress tracking for users. Developed to make learning to type fun, interactive, and challenging while enhancing overall productivity.",
  //   link: "/",
  // },
  
];

const imgVariants = {
  initial: {
    x: -500,
    y: 500,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const textVariants = {
  initial: {
    x: 500,
    y: 500,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
      staggerChildren: 0.05,
    },
  },
};

const ListItem = ({ item }) => {
  const ref = useRef();

  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <div className="pItem" ref={ref}>
      <motion.div
        variants={imgVariants}
        animate={isInView ? "animate" : "initial"}
        className="pImg"
      >
        <img src={item.img} alt="" />
      </motion.div>
      <motion.div
        variants={textVariants}
        animate={isInView ? "animate" : "initial"}
        className="pText"
      >
        <motion.h1 variants={textVariants}>{item.title}</motion.h1>
        <motion.p variants={textVariants}>{item.desc}</motion.p>
        <motion.a variants={textVariants} href={item.link}>
          <button>View Project</button>
        </motion.a>
      </motion.div>
    </div>
  );
};

const Portfolio = () => {
  const [containerDistance, setContainerDistance] = useState(0);
  const ref = useRef(null);

  // useEffect(() => {
  //   if (ref.current) {
  //     const rect = ref.current.getBoundingClientRect();
  //     setContainerDistance(rect.left);
  //   }
  // }, []);

  // FIX: Re-calculate when screen size changes
  useEffect(() => {
    const calculateDistance = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setContainerDistance(rect.left);
      }
    };

    calculateDistance();

    window.addEventListener("resize", calculateDistance);

    return () => {
      window.removeEventListener("resize", calculateDistance);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref });

  const xTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -window.innerWidth * items.length]
  );

  return (
    <div className="portfolio" ref={ref}>
      <motion.div className="pList" style={{ x: xTranslate }}>
        <div
          className="empty"
          style={{
            width: window.innerWidth - containerDistance,
            // backgroundColor: "pink",
          }}
        />
        {items.map((item) => (
          <ListItem item={item} key={item.id} />
        ))}
      </motion.div>
      <section />
      <section />
      <section />
      <section />
      <section />
      <div className="pProgress">
        <svg width="100%" height="100%" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#ddd"
            strokeWidth={20}
          />
          <motion.circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#dd4c62"
            strokeWidth={20}
            style={{ pathLength: scrollYProgress }}
            transform="rotate(-90 80 80)"
          />
        </svg>
      </div>
    </div>
  );
};

export default Portfolio;
