import { motion } from "framer-motion"
import DevRoom from "../assets/videos/PinDown.io_1755298224.mp4"
import ReactPlayer from "react-player"

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center justify-center bg-gray-900"
    >
      {/* Video de fondo */}
      <div className="absolute inset-0 z-10">
        <ReactPlayer
          src={DevRoom}
          playing
          loop
          muted
          controls={false}
          width="100%"
          height="100%"
          style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative flex flex-row w-full max-w-8xl start-center z-10 ">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="w-1/2 z-10 text-left px-8"
        >
          <h1 className="text-5xl font-outfits font-bold text-gray-medium">
            HI! I'AM {<span className="animate-flicker text-neon-cyan">GUILLERMO</span>}
          </h1>
          <div className="flex flex-col mt-6 max-w-lg text-gray-medium">
            <p className="mt-4 text-2xl font-poppins">
              FRONTEND DEVELOPER WITH{" "}
              <span
                className="font-bold"
                style={{
                  color: "#61DAFB",
                  textShadow: "0 0 8px #61DAFB, 0 0 16px #61DAFB"
                }}
              >
                REACT
              </span>
              /
              <span
                className="font-bold"
                style={{
                  color: "#3178C6",
                  textShadow: "0 0 8px #3178C6, 0 0 16px #3178C6"
                }}
              >
                TYPESCRIPT,
              </span>{" "}
              <span
                className="font-bold"
                style={{
                  color: "#42B883",
                  textShadow: "0 0 8px #42B883, 0 0 16px #42B883"
                }}
              >
                VUE
              </span>{" "}
              and{" "}
              <span
                className="font-bold"
                style={{
                  color: "#DD0031",
                  textShadow: "0 0 8px #DD0031, 0 0 16px #DD0031"
                }}
              >
                ANGULAR
              </span>
              .
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
