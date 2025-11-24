import ComputerModelContainer from "./computer/ComputerModelContainer";
import ConsoleModelContainer from "./console/ConsoleModelContainer";
import Counter from "./Counter";
import MugModelContainer from "./mug/MugModelContainer";
import "./services.css";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Mousewheel, Autoplay } from "swiper/modules";

const textVariants = {
  initial: { x: -100, y: -100, opacity: 0 },
  animate: { x: 0, y: 0, opacity: 1, transition: { duration: 1 } },
};

const listVariants = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 1, staggerChildren: 0.5 } },
};

const services = [
  { id: 1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPV0S6QPMqXN7rCVsTPsQzKSWcb2mpBU6Z4Q&s", title: "Full stack Web Developer", counter: 35 },
  { id: 2, img: "https://indglobal.in/wp-content/uploads/Popular-Frontend-Technologies-to-Consider-in-2025.webp", title: "Frontend Developer", counter: 23 },
  { id: 3, img: "https://newline.tech/wp-content/uploads/2023/07/Profession_-Backend-Developer.png", title: "Backend Developer", counter: 46 },
  { id: 4, img: "https://coruzant.com/wp-content/uploads/2023/11/16.png", title: "React Developer", counter: 30 },
  { id: 5, img: "https://cdn.bitwizards.com/media/Blogs/2022_09/UXimportance/Hero-min.png", title: "UI/UX Designer", counter: 20 },
  { id: 6, img: "https://www.onetab.ai/wp-content/uploads/2025/08/What-Are-APIs-and-How-Does-an-API-Work-A-Technical-Overview-For-Developers.png", title: "API Developer", counter: 28 },
];

const Services = () => {
  const [currentServiceId, setCurrentServiceId] = useState(1);
  const ref = useRef();
  const isInView = useInView(ref, { margin: "-200px" });
  return (
    <div className="services" ref={ref}>
      <div className="sSection left">
        <motion.h1 variants={textVariants} animate={isInView ? "animate" : "initial"} className="sTitle">
          How do I help?
        </motion.h1>

        <motion.div variants={listVariants} animate={isInView ? "animate" : "initial"} className="serviceSwiperVWrapper">
          <Swiper
            direction="vertical"
            grabCursor={true}
            centeredSlides={false}
            slidesPerView={3}
            spaceBetween={18}
            loop={true}
            speed={700}
            mousewheel={{ forceToAxis: true, releaseOnEdges: false }}
            autoplay={{ delay: 2400, disableOnInteraction: false, reverseDirection: true }}
            modules={[Mousewheel, Autoplay]}
            onSlideChange={(swiper) => {
              const idx = swiper.realIndex % services.length;
              setCurrentServiceId(services[idx].id);
            }}
            className="serviceSwiperV"
          >
            {services.map((service) => (
              <SwiperSlide key={service.id} className="serviceCardV">
                <div className="serviceIcon">
                  <img src={service.img} alt={service.title} />
                </div>
                <div className="serviceInfo">
                  <h2>{service.title}</h2>
                  <h3>{service.counter} Projects</h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <div className="counterList">
          <Counter from={0} to={104} text="Projects Completed" />
          <Counter from={0} to={72} text="Happy Clients" />
        </div>
      </div>
      <div className="sSection right">
        {currentServiceId === 1 ? (
          <ComputerModelContainer />
        ) : currentServiceId === 2 ? (
          <MugModelContainer />
        ) : currentServiceId === 3 ? (
          <ConsoleModelContainer />
        ) : currentServiceId === 4 ? (
          <ComputerModelContainer />
        ) : currentServiceId === 5 ? (
          <MugModelContainer />
        ) : (
          <ConsoleModelContainer />
        )}
      </div>
    </div>
  );
};

export default Services;
