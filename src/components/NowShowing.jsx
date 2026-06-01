import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MovieCard from './MovieCard';
import { movies } from '../data/movies';

export default function NowShowing() {
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? movies : movies.slice(0, 4);

  return (
    <section className="px-[5%] py-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-montserrat font-bold tracking-tight text-[32px] tracking-wide text-white"
        >
          Now Showing
        </motion.h2>
        <motion.a
          href="#"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ x: 4 }}
          className="font-montserrat text-brand-red text-sm font-semibold flex items-center gap-1 no-underline transition-all"
        >
          View All
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {visible.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} index={i} />
        ))}
        <AnimatePresence>
          {showAll &&
            movies.slice(4).map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i + 4} />
            ))}
        </AnimatePresence>
      </div>

      {/* Show more */}
      <div className="flex justify-center mt-10">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowAll((v) => !v)}
          className="bg-transparent border border-white/[0.12] hover:border-white/30 hover:bg-surface text-white/80 hover:text-white px-12 py-3 rounded-lg text-sm font-medium transition-all duration-200"
        >
          {showAll ? 'Show less' : 'Show more'}
        </motion.button>
      </div>
    </section>
  );
}
