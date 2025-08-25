import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen py-20 px-6 bg-gray-900 text-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-semibold mb-6 text-center text-cyan-400">Proyectos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-4 rounded-lg shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-2">Proyecto 1</h3>
            <p className="text-gray-300 text-sm">Descripción corta del proyecto.</p>
          </div>
          {/* Agregá más proyectos aquí */}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
