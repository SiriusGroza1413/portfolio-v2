import { motion } from "framer-motion"
import TechCarousel from "../components/TechCarousel"

const Technologies = () => {
  return (
    <section
      id="technologies"
      className="flex flex-col text-white min-h-screen items-center justify-center"
      style={{ background: "linear-gradient(135deg, #0d0d0f 0%, #141b2d 100%)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-4xl text-center mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold font-outfit mb-4 text-white"
          style={{
            textShadow: "0 0 8px #06b6d4, 0 0 16px #06b6d4"
          }}
        >
          My stack
        </motion.h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true, amount: 0.2 }}
        className="w-full"
      >
        <TechCarousel />
      </motion.div>
    </section>
  )
}
export default Technologies