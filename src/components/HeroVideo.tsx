import { motion, useReducedMotion } from 'framer-motion';
import { portrait } from '../data/assets';

/** Cutout portrait of Farhan Ullah — floats gently, standing in front of the giant name. */
export default function HeroVideo({ play }: { play: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex h-full items-end justify-center" aria-label="Portrait of Farhan Ullah">
      <motion.img
        src={portrait}
        alt="Farhan Ullah"
        className="max-h-full w-auto object-contain object-bottom"
        style={{
          opacity: play ? 1 : 0,
          filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.45))',
          transition: 'opacity 1s ease',
        }}
        animate={play && !reduce ? { y: [0, -12, 0], rotate: [0, -0.6, 0] } : undefined}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
