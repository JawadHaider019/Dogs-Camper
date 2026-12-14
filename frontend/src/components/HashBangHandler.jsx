'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { scrollToElement } from '@/lib/scrollTo';

const HASH_BANG_MAP = {
  'dog-camper': 'philosophie',
  fahrzeuge: 'flotte',
  verfuegbarkeit: 'verfuegbarkeit',
  warum: 'warum',
  kundenstimmen: 'kundenstimmen',
  kontakt: 'kontakt',
};

export function HashBangHandler() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash || '';
      if (!hash.startsWith('#!/')) return;
      const slug = hash.replace(/^#!\//, '').replace(/\/$/, '').toLowerCase();
      const targetId = HASH_BANG_MAP[slug] || slug;
      if (pathname !== '/') {
        router.replace(`/#${targetId}`);
        return;
      }
      setTimeout(() => scrollToElement(targetId), 120);
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [pathname, router]);

  return null;
}
