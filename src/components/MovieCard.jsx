import { motion } from 'framer-motion';

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#f4c542">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default function MovieCard({ movie, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.22 } }}
      className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden cursor-pointer group"
    >
      {/* Poster */}
      <div className="relative h-[260px] overflow-hidden">
        <motion.img
          src={movie.image}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.07 }}
          transition={{ duration: 0.4 }}
        />
        {/* Quality badge */}
        <span className="absolute top-2.5 left-2.5 bg-black/70 border border-white/20 rounded text-[10px] font-bold tracking-wider px-2 py-0.5 text-white">
          {movie.quality}
        </span>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="w-12 h-12 rounded-full bg-brand-red/90 flex items-center justify-center"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5">
        <p className="font-montserrat tracking-tight font-semibold text-sm text-white truncate mb-1">{movie.title}</p>
        <p className="font-montserrat text-xs text-white/40 mb-3">
          {movie.year} · {movie.genre} · {movie.duration}
        </p>
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="font-montserrat bg-brand-red hover:bg-brand-dark text-white text-xs font-semibold px-4 py-1.5 rounded-md transition-colors duration-200"
          >
            Buy Ticket
          </motion.button>
          <div className="font-montserrat flex items-center gap-1 text-sm font-semibold text-[#f4c542]">
            <StarIcon />
            {movie.rating}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
