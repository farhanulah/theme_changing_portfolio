import { portrait } from '../data/assets';

/** Hero portrait of Farhan Ullah (replaces the template's hero film). */
export default function HeroVideo({ play }: { play: boolean }) {
  return (
    <div className="relative flex h-full items-end justify-center" aria-label="Portrait of Farhan Ullah">
      <img
        src={portrait}
        alt="Farhan Ullah"
        className="max-h-full w-auto rounded-t-[3px] object-cover object-top transition-opacity duration-1000"
        style={{ opacity: play ? 1 : 0, maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)' }}
      />
    </div>
  );
}
