import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { certifications, recognitions, timeline } from '../data/portfolio';
import SectionLabel from './ui/SectionLabel';
import SplitText from './ui/SplitText';
import Reveal from './ui/Reveal';

export default function Experience() {
  const lineRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [certOpen, setCertOpen] = useState<number | null>(null);
  useEffect(() => {
    if (certOpen === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(null);
      if (e.key === 'ArrowRight') setCertOpen((n) => (n === null ? n : (n + 1) % certifications.length));
      if (e.key === 'ArrowLeft') setCertOpen((n) => (n === null ? n : (n - 1 + certifications.length) % certifications.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certOpen]);

  return (
    <section id="experience" className="relative px-4 pt-8 pb-24 md:px-8 md:pt-10 md:pb-32" aria-labelledby="experience-title">
      <div className="mb-12 md:mb-16">
        <SectionLabel index="04">Experience</SectionLabel>
        <h2 id="experience-title" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
          <SplitText text="The path," className="block" />
          <SplitText text="so far." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
        </h2>
      </div>

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Timeline */}
        <div className="lg:col-span-7">
          <h3 className="mb-6 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Work &amp; education</h3>
          <ol ref={lineRef} className="relative">
            <span aria-hidden="true" className="absolute top-1 bottom-1 left-[5px] w-px bg-line" />
            <motion.span aria-hidden="true" style={{ scaleY: reduce ? 1 : scaleY }} className="absolute top-1 bottom-1 left-[5px] w-px origin-top bg-fg" />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.06} className={`relative pl-8 ${i > 0 ? 'mt-10' : ''}`}>
                <span aria-hidden="true" className="absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border border-fg bg-bg" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-[clamp(1.2rem,1.7vw,1.5rem)] leading-tight font-medium tracking-[-0.03em]">{t.title}</h4>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-muted">{t.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  <span className="text-fg">{t.org}</span>
                  {t.place ? ` · ${t.place}` : ''}
                </p>
                <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-muted">
                  {t.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-[0.75em] h-px w-2.5 shrink-0 bg-faint" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Recognition */}
        <div className="lg:col-span-5">
          <h3 className="mb-6 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Recognition</h3>
          <ul className="border-t border-line">
            {recognitions.map((r, i) => {
              const Tag = r.link ? 'a' : 'div';
              return (
                <Reveal as="li" key={r.title} delay={i * 0.04} y={14}>
                  <Tag
                    {...(r.link ? { href: r.link, target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-start justify-between gap-4 border-b border-line py-4"
                  >
                    <span>
                      <span className="block font-medium tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1">{r.title}</span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {r.org} — {r.detail}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 pt-1 font-mono text-[9.5px] tracking-[0.16em] text-faint uppercase">
                      {r.kind}
                      {r.link && <ArrowUpRight size={12} className="text-fg" />}
                    </span>
                  </Tag>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Certifications — in-page gallery, click to view here */}
      <div className="mt-20 md:mt-24">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Certifications · {certifications.length}</h3>
          <span className="text-xs text-faint">Tap any certificate to view it here</span>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.name} delay={(i % 3) * 0.06} y={16}>
              <button
                type="button"
                onClick={() => setCertOpen(i)}
                data-cursor="view"
                data-cursor-label="View"
                aria-label={`View certificate: ${c.name}`}
                className="group block w-full text-left"
              >
                <span className="block aspect-[4/3] overflow-hidden rounded-[3px] border border-line bg-white">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-contain p-2 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                </span>
                <span className="mt-3 block font-mono text-[9.5px] tracking-[0.18em] text-muted uppercase">{c.issuer}</span>
                <span className="mt-1 block text-sm leading-snug">{c.name}</span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {certOpen !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={certifications[certOpen].name}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setCertOpen(null)} aria-hidden="true" />
            <motion.figure
              key={certOpen}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-full"
            >
              <img
                src={certifications[certOpen].image}
                alt={certifications[certOpen].name}
                className="max-h-[82svh] w-auto max-w-[92vw] rounded-[3px] bg-white object-contain shadow-2xl"
              />
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
                <span>
                  <span className="block font-mono text-[10px] tracking-[0.18em] uppercase opacity-60">{certifications[certOpen].issuer}</span>
                  <span className="block">{certifications[certOpen].name}</span>
                </span>
                <span className="font-mono text-[11px] opacity-60">{certOpen + 1} / {certifications.length}</span>
              </figcaption>
            </motion.figure>
            <button type="button" onClick={() => setCertOpen(null)} aria-label="Close" className="absolute top-4 right-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black">
              <X size={18} />
            </button>
            <button type="button" onClick={() => setCertOpen((certOpen - 1 + certifications.length) % certifications.length)} aria-label="Previous certificate" className="absolute top-1/2 left-3 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black md:left-6">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => setCertOpen((certOpen + 1) % certifications.length)} aria-label="Next certificate" className="absolute top-1/2 right-3 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black md:right-6">
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
