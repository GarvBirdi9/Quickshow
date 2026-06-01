import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { trailers } from '../data/movies';

function PlayIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white" style={{ marginLeft: 3 }}>
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

export default function Trailers() {
  const [activeId, setActiveId] = useState(1);
  const active = trailers.find((t) => t.id === activeId);

  return (
    <section className="px-[5%] py-20 bg-surface">
      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-montserrat font-bold tracking-tight text-[32px] tracking-wide text-white mb-6"
      >
        Trailers
      </motion.h2>

      {/* Main trailer */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl overflow-hidden mb-4 cursor-pointer group"
        style={{ aspectRatio: '16 / 7' }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={active.id}
            src={active.image}
            alt="Trailer"
            className="w-full h-full object-cover brightness-[0.6] group-hover:brightness-[0.45] transition-all duration-300"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        {/* Play button */}
        <motion.div
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-brand-red/85 backdrop-blur-sm flex items-center justify-center shadow-lg"
        >
          <PlayIcon size={28} />
        </motion.div>
      </motion.div>

      {/* Thumbnail strip */}
      <div className="flex items-center justify-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {trailers.map((trailer) => (
          <motion.div
            key={trailer.id}
            whileHover={{ y: -3 }}
            onClick={() => setActiveId(trailer.id)}
            className={`flex-none w-[140px] rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-200 relative ${
              activeId === trailer.id ? 'border-brand-red' : 'border-transparent'
            }`}
            style={{ aspectRatio: '16 / 10' }}
          >
            <img
              src={trailer.thumb}
              alt={`Trailer ${trailer.id}`}
              className="w-full h-full object-cover brightness-[0.6]"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center">
                <PlayIcon size={14} />
              </div>
            </div>
            {activeId === trailer.id && (
              <motion.div
                layoutId="activeThumb"
                className="absolute inset-0 border-2 border-brand-red rounded-lg pointer-events-none"
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
