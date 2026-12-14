'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { useSiteContent } from '@/components/SiteContentProvider';

const SPOTIFY_EMBED_URL =
  'https://open.spotify.com/embed/episode/6PfaeolmmDGZ87mJmAkZoq?utm_source=generator&theme=0';

export function PodcastSection({ adminPreview = false } = {}) {
  const reduced = useReducedMotion();
  const { podcast } = useSiteContent();
  const enabled = podcast?.enabled !== false;
  const embedUrl = podcast?.embedUrl || SPOTIFY_EMBED_URL;

  if (!enabled && !adminPreview) {
    return null;
  }

  return (
    <section
      id="podcast"
      className={`relative py-16 sm:py-20 bg-white border-b border-[#A09048]/20 overflow-x-clip ${
        !enabled ? 'opacity-50' : ''
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {!enabled && adminPreview && (
          <div className="mb-3 inline-block px-3 py-1 bg-amber-100 border border-amber-400 text-amber-900 font-spartan font-bold text-xs uppercase tracking-wider">
            Podcast deaktiviert (auf der Live-Website ausgeblendet)
          </div>
        )}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: EASE_CINE }}
          className="bg-[#172002] border border-[#A09048]/40 p-4 sm:p-6 shadow-[0_24px_60px_-24px_rgba(23,32,2,0.35)]"
        >
          <iframe
            src={embedUrl}
            title="Dog-Camper Podcast Episode auf Spotify"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="w-full h-[180px] sm:h-[152px] rounded-xl border-0 block"
          />
        </motion.div>
      </div>
    </section>
  );
}
