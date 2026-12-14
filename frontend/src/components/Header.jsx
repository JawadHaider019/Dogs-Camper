'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import {
  ChevronDown,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { useScrollLock } from '@/lib/useScrollLock';
import { scrollToElement } from '@/lib/scrollTo';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { SiteSearch } from '@/components/SiteSearch';

/**
 * Site chrome, carrying the live site's menu unchanged: the same eight
 * items in the same order, the same two submenus, and the real logo.
 *
 * Two tiers, as on the original — a thin utility strip for phone, mail and
 * social, then the brand and the menu. The strip is the first thing to go
 * when the visitor starts reading; the menu bar stays until they scroll
 * down, then retracts and returns on the way back up.
 *
 * The logo is a transparent PNG whose wordmark is dark brown, so it is
 * carried on a light plate rather than laid straight onto the hero video —
 * otherwise "DOG" disappears into the footage.
 */

/** One desktop menu entry, with its submenu if it has one. */
function NavItem({ item, scrolled, isActive, isHome, onNavigate }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // A small grace period, so crossing the gap to the submenu does not
  // snatch it away mid-movement.
  const openNow = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  const linkTone = isActive
    ? scrolled
      ? 'text-[#889028]'
      : 'text-[#A09048]'
    : scrolled
      ? 'text-[#384808] hover:text-[#889028]'
      : 'text-white/90 hover:text-[#A09048]';

  const underlineClass = isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full';
  const itemHref = item.href ?? (isHome ? `#${item.id}` : `/#${item.id}`);

  if (!hasChildren) {
    return (
      <a
        href={itemHref}
        aria-current={isActive ? 'location' : undefined}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(item.id, item.href);
        }}
        className={`relative inline-flex items-center h-9 leading-none font-spartan font-bold text-[13px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors no-underline after:absolute after:left-0 after:bottom-0.5 after:h-[2px] after:bg-[#A09048] after:rounded-full after:transition-[width] after:duration-500 ${underlineClass} ${linkTone}`}
      >
        {item.label}
      </a>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocusCapture={openNow}
      onBlurCapture={closeSoon}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => onNavigate(item.id, item.href)}
        className={`relative inline-flex items-center gap-1.5 h-9 p-0 m-0 bg-transparent border-0 leading-none font-spartan font-bold text-[13px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors cursor-pointer after:absolute after:left-0 after:bottom-0.5 after:h-[2px] after:bg-[#A09048] after:rounded-full after:transition-[width] after:duration-500 ${underlineClass} ${linkTone}`}
      >
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <motion.ul
        initial={false}
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : 10 }}
        transition={{ duration: 0.28, ease: EASE_CINE }}
        style={{
          visibility: open ? 'visible' : 'hidden',
          pointerEvents: open ? 'auto' : 'none',
        }}
        className="absolute left-0 top-full pt-4 m-0 list-none min-w-[16rem] z-50"
      >
            <div className="rounded-2xl bg-white border border-[#A09048]/30 shadow-[0_26px_60px_-24px_rgba(23,32,2,0.45)] p-2 overflow-hidden">
              {item.children.map((child) => (
                <li key={child.label}>
                  {child.external ? (
                    <a
                      href={child.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl font-body text-sm font-semibold text-[#384808] hover:bg-[#F4F2E6] hover:text-[#889028] transition-colors no-underline"
                    >
                      <span>{child.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={child.href ?? `#${child.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(child.id, child.href);
                        setOpen(false);
                      }}
                      className="block px-4 py-3 rounded-xl font-body text-sm font-semibold text-[#384808] hover:bg-[#F4F2E6] hover:text-[#889028] transition-colors no-underline"
                    >
                      {child.label}
                    </a>
                  )}
                </li>
              ))}
        </div>
      </motion.ul>
    </div>
  );
}

export function Header({ onOpenInquiry }) {
  const siteContent = useSiteContent();
  const { navigation, brand, company } = siteContent;
  const pathname = usePathname() || '/';
  const router = useRouter();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { containerRef } = useFocusTrap(mobileMenuOpen);
  // Lenis drives the scroll position itself, so `overflow: hidden` alone
  // does not hold the page behind the drawer — the drawer is the one
  // overlay a phone actually uses, and it was the one not calling this.
  useScrollLock(mobileMenuOpen);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  const visibleLinks = useMemo(
    () =>
      navigation.links
        .filter((item) => {
          if (item.href && item.href === pathname) return false;
          if (item.hideOnRoutes?.includes(pathname)) return false;
          if (item.onlyOnRoutes && !item.onlyOnRoutes.includes(pathname)) return false;
          return true;
        })
        .map((item) => {
          if (!Array.isArray(item.children)) return item;
          return {
            ...item,
            children: item.children.filter((child) => {
              if (child.href && child.href === pathname) return false;
              if (child.hideOnRoutes?.includes(pathname)) return false;
              return true;
            }),
          };
        }),
    [navigation.links, pathname],
  );

  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }

    const sectionIds = navigation.links
      .map((item) => item.id)
      .filter((id) => id && id !== 'top');

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, navigation.links]);

  useEffect(() => {
    const heroEl = document.getElementById('top');
    setScrolled(heroEl ? heroEl.getBoundingClientRect().bottom <= 96 : !isHome);
  }, [isHome, pathname]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const delta = latest - previous;

    const heroEl = document.getElementById('top');
    const pastHero = heroEl
      ? heroEl.getBoundingClientRect().bottom <= 96
      : !isHome || latest > 90;
    setScrolled(pastHero);

    if (mobileMenuOpen || latest < 180) {
      setHidden(false);
      return;
    }
    if (delta > 6) setHidden(true);
    else if (delta < -6) setHidden(false);
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id, href) => {
    setMobileMenuOpen(false);
    if (href) {
      if (href === '/' && isHome) {
        scrollToElement('top');
      } else {
        router.push(href);
      }
      return;
    }
    if (!isHome) {
      router.push(id === 'top' ? '/' : `/#${id}`);
      return;
    }
    scrollToElement(id);
  };

  const Brand = () => (
    <a
      href={isHome ? '#top' : '/'}
      onClick={(e) => {
        e.preventDefault();
        handleNavClick('top', '/');
      }}
      aria-label={`${brand.name} — Zur Startseite`}
      className="inline-flex items-center gap-3 no-underline group shrink-0"
    >
      <span className="grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-[0_8px_22px_-10px_rgba(23,32,2,0.5)] transition-transform duration-500 group-hover:scale-105 shrink-0">
        <img
          src={brand.logo}
          alt={brand.logoAlt}
          width={48}
          height={48}
          className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
        />
      </span>
    </a>
  );

  return (
    <>
      <motion.header
        animate={reduced ? undefined : { y: hidden ? '-130%' : '0%', opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.6, ease: EASE_CINE }}
        className="fixed top-0 inset-x-0 z-40 pointer-events-none"
      >
        {/* ---- Legibility scrim ----
             `scrolled` only turns true once the hero's bottom clears the
             bar, and the hero is three screens tall, so the header spends
             2,021 px over moving artwork: the headline, then the bento
             grid, then the green curtain. White-on-anything is not legible
             across all three, so the transparent state carries its own
             scrim rather than a solid band over the video.

             It belongs to the header as a whole, behind both strips. As a
             child of the main bar it reached up over the utility strip,
             and because that strip is not positioned the scrim painted on
             top of it — the contact row looked like it was sitting behind
             an overlay. Here it is the first child and both strips below
             it are positioned, so it stays underneath them. */}
        {!scrolled && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -bottom-8 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(23,32,2,0.72) 0%, rgba(23,32,2,0.45) 62%, rgba(23,32,2,0) 100%)',
            }}
          />
        )}

        {/* ---- Utility strip: contact and social, as on the live site ---- */}
        <motion.div
          animate={reduced ? undefined : { height: scrolled ? 0 : 'auto', opacity: scrolled ? 0 : 1 }}
          transition={{ duration: 0.45, ease: EASE_CINE }}
          className="relative pointer-events-auto overflow-hidden bg-transparent"
        >
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-5 min-w-0">
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 text-[#F4F2E6] hover:text-[#A09048] transition-colors no-underline text-xs font-semibold whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#A09048] shrink-0" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="hidden sm:inline-flex items-center gap-2 text-[#F4F2E6] hover:text-[#A09048] transition-colors no-underline text-xs font-semibold truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#A09048] shrink-0" aria-hidden="true" />
                {company.email}
              </a>
              <span className="hidden lg:inline text-xs text-[#F4F2E6]/55 font-medium whitespace-nowrap">
                {brand.utilityNote}
              </span>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
              <a
                href={company.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dog-Camper auf Facebook"
                className="inline-flex items-center gap-1.5 text-[#F4F2E6]/90 hover:text-[#A09048] transition-colors no-underline text-xs font-semibold"
              >
                <span className="grid place-items-center w-6 h-6 rounded-md bg-[#F4F2E6] text-[#384808]">
                  <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="hidden sm:inline">Facebook</span>
              </a>
              <a
                href={company.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dog-Camper auf Instagram"
                className="inline-flex items-center gap-1.5 text-[#F4F2E6]/90 hover:text-[#A09048] transition-colors no-underline text-xs font-semibold"
              >
                <span className="grid place-items-center w-6 h-6 rounded-md bg-[#F4F2E6] text-[#384808]">
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="hidden sm:inline">Instagram</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* ---- Main bar ---- */}
        <div
          className={`relative pointer-events-auto transition-colors duration-300 ${
            scrolled
              ? 'bg-white border-b border-[#A09048]/20 shadow-[0_8px_28px_-12px_rgba(23,32,2,0.16)]'
              : 'bg-transparent pt-3'
          }`}
        >
          <div className="max-w-[1480px] mx-auto flex items-center justify-between gap-5 px-4 sm:px-6 lg:px-8 py-2.5">
            <Brand />

            <nav
              aria-label="Hauptnavigation"
              className="hidden xl:flex items-center gap-7 2xl:gap-8"
            >
              {visibleLinks.map((item) => {
                const isActive =
                  isHome &&
                  (activeSection === item.id ||
                    item.children?.some((c) => c.id === activeSection));
                return (
                  <NavItem
                    key={item.label}
                    item={item}
                    scrolled={scrolled}
                    isActive={isActive}
                    isHome={isHome}
                    onNavigate={handleNavClick}
                  />
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Suche öffnen"
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                  scrolled
                    ? 'bg-[#F4F2E6] text-[#384808] border-[#A09048]/40 hover:bg-[#A09048]/20'
                    : 'bg-[#172002]/70 text-white border-[#A09048]/40 hover:bg-[#384808]'
                }`}
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Menü öffnen"
                aria-expanded={mobileMenuOpen}
                className={`xl:hidden p-2.5 rounded-xl border transition-colors cursor-pointer ${
                  scrolled
                    ? 'bg-[#F4F2E6] text-[#384808] border-[#A09048]/40'
                    : 'bg-[#172002]/70 text-white border-[#A09048]/40'
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <SiteSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* ---- Mobile drawer: every item, submenus included ---- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_CINE }}
            className="fixed inset-0 z-50 bg-[#172002]/75 backdrop-blur-sm xl:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              ref={containerRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white flex flex-col shadow-2xl border-l border-[#A09048]/30"
            >
              <div className="flex items-center justify-between gap-3 p-5 border-b border-[#A09048]/20 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[#F4F2E6] shrink-0">
                    <img src={brand.logo} alt={brand.logoAlt} className="w-10 h-10 object-contain" />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Menü schließen"
                  className="p-2 rounded-xl bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav
                className="flex-1 overflow-y-auto overscroll-contain p-5"
                aria-label="Mobile Menüpunkte"
                data-lenis-prevent
              >
                <ul className="list-none p-0 m-0 flex flex-col">
                  {visibleLinks.map((item) => {
                    const isActive =
                      isHome &&
                      (activeSection === item.id ||
                        item.children?.some((c) => c.id === activeSection));
                    return (
                      <li key={item.label} className="border-b border-[#F4F2E6]">
                        <a
                          href={item.href ?? (isHome ? `#${item.id}` : `/#${item.id}`)}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id, item.href);
                          }}
                          className={`block py-3.5 font-spartan font-bold text-xl no-underline uppercase transition-colors ${
                            isActive
                              ? 'text-[#889028]'
                              : 'text-[#384808] hover:text-[#889028]'
                          }`}
                        >
                          {item.label}
                        </a>

                      {Array.isArray(item.children) && (
                        <ul className="list-none p-0 m-0 pb-3 pl-4 flex flex-col gap-1">
                          {item.children.map((child) =>
                            child.external ? (
                              <li key={child.label}>
                                <a
                                  href={child.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 py-2 font-body text-sm font-semibold text-[#585828] hover:text-[#889028] no-underline transition-colors"
                                >
                                  {child.label}
                                  <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                                </a>
                              </li>
                            ) : (
                              <li key={child.label}>
                                <a
                                  href={child.href ?? `#${child.id}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(child.id, child.href);
                                  }}
                                  className="block py-2 font-body text-sm font-semibold text-[#585828] hover:text-[#889028] no-underline transition-colors"
                                >
                                  {child.label}
                                </a>
                              </li>
                            ),
                          )}
                        </ul>
                      )}
                    </li>
                    );
                  })}
                </ul>

                {/* Contact, mirroring the utility strip */}
                <div className="mt-7 space-y-3">
                  <a
                    href={company.phoneHref}
                    className="flex items-center gap-3 text-sm font-semibold text-[#384808] hover:text-[#889028] no-underline transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#A09048]" aria-hidden="true" />
                    {company.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-3 text-sm font-semibold text-[#384808] hover:text-[#889028] no-underline transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#A09048] shrink-0" aria-hidden="true" />
                    {company.email}
                  </a>
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={company.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Dog-Camper auf Facebook (öffnet in neuem Tab)"
                      className="grid place-items-center w-11 h-11 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] hover:bg-[#384808] hover:text-[#A09048] hover:border-[#384808] transition-colors no-underline"
                    >
                      <Facebook className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a
                      href={company.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Dog-Camper auf Instagram (öffnet in neuem Tab)"
                      className="grid place-items-center w-11 h-11 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] hover:bg-[#384808] hover:text-[#A09048] hover:border-[#384808] transition-colors no-underline"
                    >
                      <Instagram className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </nav>

              <div className="p-5 border-t border-[#A09048]/20 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInquiry?.();
                  }}
                  className="w-full h-12 rounded-xl bg-[#384808] hover:bg-[#A09048] text-white font-spartan font-extrabold text-sm uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  Jetzt anfragen
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
