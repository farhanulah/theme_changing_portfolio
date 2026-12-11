import { motion } from 'framer-motion';
import { portrait } from '../data/assets';

/** Full-body cutout of Farhan Ullah in shalwar kameez — feet planted on the floor line. */
export default function HeroVideo({ play }: { play: boolean }) {
  return (
    <div className="relative flex h-full items-end justify-center" aria-label="Portrait of Farhan Ullah">
      {/* ground shadow so he stands on the floor, not floating */}
      <div
        aria-hidden="true"
        className="absolute bottom-[0.5%] left-1/2 h-[2.2%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-md"
        style={{ opacity: play ? 1 : 0, transition: 'opacity 1s ease' }}
      />
      <motion.img
        src={portrait}
        alt="Farhan Ullah"
        fetchPriority="high"
        className="relative max-h-full w-auto object-contain object-bottom"
        style={{
          opacity: play ? 1 : 0,
          filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.35))',
          transition: 'opacity 1s ease',
        }}
      />
    </div>
  );
}
