'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { Quote } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { SectionIntro } from '@/components/motion/SectionIntro';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { getApiBase, resolveMediaUrl } from '@/lib/api';

/**
 * Guest voices, staged as three lit panels.
 *
 * Each card arrives on a hinge from its own side of the row — outer cards
 * swing further than the middle one, which gives the group a centre and
 * stops three identical fade-ups reading as a spreadsheet. The active card
 * takes the hero's dark olive, so attention is carried by the same colour
 * the film opened with.
 */
export function TestimonialsSection() {
  const siteContent = useSiteContent();
  const { testimonials } = siteContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 26 });

  // Giant ghost quote mark drifting behind the row.
  const markY = useTransform(smooth, [0, 1], [90, -90]);
  const markOpacity = useTransform(smooth, [0, 0.35, 0.75, 1], [0, 0.06, 0.06, 0]);

  const [items, setItems] = useState(testimonials.items);

  useEffect(() => {
    setItems(testimonials.items);
  }, [testimonials.items]);

  useEffect(() => {
    fetch(`${getApiBase()}/api/cms`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.reviews) && d.reviews.length > 0) {
          setItems(d.reviews);
        }
      })
      .catch(() => {});
  }, []);

  const mid = (items.length - 1) / 2;
  // The three cards are a row from `md` up and a stack below it.
  const isRow = useMediaQuery('(min-width: 768px)');

  return (
    <section
      id="kundenstimmen"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 lg:py-36 bg-white overflow-hidden cine-grain"
    >
      {/* Ghost quote mark — parallax depth behind the cards */}
      <motion.div
        aria-hidden="true"
        style={reduced ? { opacity: 0.05 } : { y: markY, opacity: markOpacity }}
        className="pointer-events-none absolute -top-6 sm:-top-10 -right-[8%] sm:right-[4%] z-0"
      >
        <Quote className="w-[52vw] h-[52vw] sm:w-[44vw] sm:h-[44vw] max-w-[560px] max-h-[560px] text-[#384808]" />
      </motion.div>

      <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionIntro
          tag={testimonials.tag}
          Icon={Quote}
          headline={testimonials.headline}
          className="max-w-2xl mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const isActive = activeIdx === idx;
            // Outer cards swing in from their own side; the middle rises.
            const side = idx - mid;

            return (
              <motion.blockquote
                key={item.id || `${item.author}-${idx}`}
                initial={
                  reduced
                    ? undefined
                    : {
                        opacity: 0,
                        y: isRow ? 64 : 34,
                        rotateY: isRow ? side * -9 : 0,
                        rotateX: isRow ? -7 : 0,
                        filter: `blur(${isRow ? 12 : 7}px)`,
                      }
                }
                whileInView={
                  reduced
                    ? undefined
                    : { opacity: 1, y: 0, rotateY: 0, rotateX: 0, filter: 'blur(0px)' }
                }
                viewport={{ once: true, margin: '-8%' }}
                transition={{
                  duration: isRow ? 0.95 : 0.7,
                  delay: idx * (isRow ? 0.12 : 0.07),
                  ease: EASE_CINE,
                }}
                style={{ transformPerspective: 1400 }}
                whileHover={reduced ? undefined : { y: -8 }}
                whileTap={reduced || isRow ? undefined : { scale: 0.985 }}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocusCapture={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                tabIndex={0}
                aria-current={isActive ? 'true' : undefined}
                className={`relative overflow-hidden p-7 sm:p-8 flex flex-col justify-between m-0 border cursor-pointer transition-[background-color,color,border-color,box-shadow] duration-500 ${
                  isActive
                    ? 'bg-[#384808] text-white border-[#A09048] shadow-[0_34px_74px_-26px_rgba(23,32,2,0.45)]'
                    : 'bg-[#F4F2E6] text-[#384808] border-[#A09048]/30'
                }`}
              >
                {isActive && !reduced && <div className="cine-sweep" aria-hidden="true" />}

                {/* Gold rail that extends on the active card */}
                <motion.span
                  aria-hidden="true"
                  animate={{ scaleX: isActive ? 1 : 0.35, opacity: isActive ? 1 : 0.45 }}
                  transition={{ duration: 0.6, ease: EASE_CINE }}
                  className="gold-bar absolute top-5 left-7 right-7 origin-left z-[3]"
                />

                <div className="relative z-[2]">
                  <div className="flex items-center justify-between gap-4 mt-3 mb-5">
                    {item.image && (
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#A09048]/60 bg-[#172002] shrink-0">
                        <img
                          src={resolveMediaUrl(item.image)}
                          alt={item.meta}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <Quote
                      className={`w-8 h-8 transition-colors duration-500 ${
                        isActive ? 'text-[#A09048]/70' : 'text-[#889028]/35'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={`font-body text-sm sm:text-base leading-relaxed mb-7 transition-colors duration-500 ${
                      isActive ? 'text-[#F4F2E6]' : 'text-[#384808]'
                    }`}
                  >
                    {item.quote}
                  </p>
                </div>

                <footer
                  className={`relative z-[2] pt-5 border-t transition-colors duration-500 ${
                    isActive ? 'border-[#A09048]/40' : 'border-[#A09048]/25'
                  }`}
                >
                  <div
                    className={`font-spartan font-extrabold text-base transition-colors duration-500 ${
                      isActive ? 'text-white' : 'text-[#384808]'
                    }`}
                  >
                    {item.author}
                  </div>
                  <div
                    className={`text-xs font-medium mt-1 transition-colors duration-500 ${
                      isActive ? 'text-[#F4F2E6]/75' : 'text-[#585828]'
                    }`}
                  >
                    {item.meta}
                  </div>
                </footer>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
