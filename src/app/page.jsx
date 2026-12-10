'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { PhilosophySection } from '@/components/PhilosophySection';
import { FleetSection } from '@/components/FleetSection';
import { AvailabilityWidgetSection } from '@/components/AvailabilityWidgetSection';
import { AboutSection } from '@/components/AboutSection';
import { AddonsSection } from '@/components/AddonsSection';
import { PodcastSection } from '@/components/PodcastSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FooterCurtainStage } from '@/components/FooterCurtainStage';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';
import { SmoothScroll } from '@/components/SmoothScroll';
import { ScrollProgress } from '@/components/motion/ScrollProgress';

export default function HomePage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [draft, setDraft] = useState(null);

  const openInquiry = (vehicleName = null, prefill = null) => {
    setSelectedVehicle(vehicleName);
    setDraft(prefill);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#FFFFFF]">
      <SmoothScroll />
      <ScrollProgress />
      <Header onOpenInquiry={() => openInquiry()} />

      <main id="hauptinhalt" className="flex-1 w-full max-w-full overflow-x-clip">
        <HeroSection />
        <PhilosophySection />
        <FleetSection onSelectVehicle={(name) => openInquiry(name)} />
        <AvailabilityWidgetSection />
        <AboutSection />
        <AddonsSection
          onSelectAddon={(addonTitle) =>
            openInquiry(null, { notes: `Zusatzpaket gewünscht: ${addonTitle}` })
          }
        />
        <PodcastSection />
        <TestimonialsSection />
      </main>

      <FooterCurtainStage />
      <ScrollToTopButton />

      <InquiryModal
        isOpen={inquiryOpen}
        initialVehicle={selectedVehicle}
        initialDraft={draft}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
