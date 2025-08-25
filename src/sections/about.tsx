import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const About = () => {
  return (
    <section
      id="about"
      className="text-white min-h-screen flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #0d0d0f 0%, #141b2d 100%)",
      }}
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="w-full max-w-4xl text-center mx-auto"
      >
        <motion.h2
          className="text-3xl font-semibold font-outfit mb-4 text-neon-cyan"
          style={{textShadow: "0 0 8px text-neon-cyan, 0 0 16px text-neon-cyan"}}
          variants={item}
        >
          About me
        </motion.h2>

        <motion.p className="text-gray-300 font-poppins text-lg" variants={item}>
          For a year and a half, I worked on an agile team designing and developing modern interfaces in record time, 
          connecting projects to the backend and ensuring a smooth user experience. I used Figma for design and layout,
          and collaborated closely with my team following agile methodologies and version control with Git.
          Additionally, I have experience in backend development, working with Node.js, PostgreSQL, and various tools that complement the workflow. 
          Outside of coding, I clear my mind by going to the gym, acting, watching motorsports, or playing video games
          (my favorite series include Ace Combat, Horizon, Elden Ring, among others) are my ways of recharging my batteries to come back stronger.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default About;
