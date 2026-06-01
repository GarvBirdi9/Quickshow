import { motion } from "framer-motion";
import myBackground from "../../assets/guardians.jpg";
import marvelIcon from "../../assets/marvelLogo.svg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-[10%] px-[5%] overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-center bg-cover"
        style={{
          backgroundImage: `url(${myBackground})`,
          filter: "brightness(0.8)",
        }}
        initial={{ scale: 1.08, scaleX: -1 }}
        animate={{ scale: 1.14, scaleX: -1 }}
        transition={{
          duration: 16,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg/95 via-bg/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />

      {/* Content */}
      <div className="relative max-w-2xl">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2  rounded px-3 py-1 text-xs font-bold tracking-widest uppercase text-white/80 mb-4"
        >
          <span className="w-2 h-2 rounded-full inline-block animate-pulse" />
          <img src={marvelIcon} />
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-montserrat font-bold tracking-tight text-[clamp(40px,9vw,80px)] leading-[0.92] tracking-wide mb-5 text-white"
        >
          Guardians
          <br />
          of the Galaxy
        </motion.h1>

        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-montserrat flex items-center gap-3 text-white/50 text-sm font-medium mb-5"
        >
          {["Action", "Adventure", "Sci-Fi", "2018", "2h 8m"].map((item, i) => (
            <span key={item} className="font-montserrat flex items-center gap-3">
              {item}
              {i < 4 && (
                <span className="w-1 h-1 rounded-full bg-white/30 inline-block" />
              )}
            </span>
          ))}
        </motion.div>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-montserrat font-bold text-white/60 text-base leading-relaxed mb-8 max-w-md"
        >
          In a post-apocalyptic world where cities ride on wheels and consume
          each other to survive, two people meet in London and try to stop a
          conspiracy.
        </motion.p>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex gap-4 items-center"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bg-brand-red hover:bg-brand-dark text-white px-8 py-3.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors duration-200 font-montserrat font-bold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Explore Movies
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="font-montserrat bg-transparent border border-white/25 hover:border-white/50 hover:bg-white/5 text-white px-8 py-3.5 rounded-lg text-sm font-medium transition-all duration-200"
          >
            View Details
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 right-[5%] flex flex-col items-center gap-2 text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
