import { TypeAnimation } from "react-type-animation";
import { motion } from "motion/react";

const Speech = () => {
  return (
    <motion.div
      className="bubbleContainer"
      animate={{ opacity: [0, 1] }}
      transition={{ duration: 1 }}
    >
      <div className="bubble">
        <TypeAnimation
          sequence={[
            1000,
            
             "👋 Hi, I’m Karanam Sreekar!",
            2000,
            "🚀 A passionate Frontend Developer skilled in React.js, Next.js, and Tailwind CSS.",
            2000,
            "💻 Experienced in Backend development using Node.js, Express, and MySQL.",
            2000,
            "🌐 I build scalable, responsive, and dynamic full-stack web applications.",
            2000,
            "🎨 I love creating smooth UI/UX experiences using animations and modern design trends.",
            2000,
            "⚙️ Familiar with Git, APIs, and RESTful integrations.",
            2000,
            "💬 Constantly learning and exploring new web technologies.",
            2000,
            "👨‍💻 Turning ideas into interactive digital experiences!",
            2000,
          ]}
          wrapper="span"
          speed={40}
          deletionSpeed={60}
          // omitDeletionAnimation
          repeat={Infinity}
        />
      </div>
      <img src="/bogbag.png" alt="" />
    </motion.div>
  );
};

export default Speech;
