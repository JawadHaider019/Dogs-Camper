'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';
import { PreiseSections } from '@/components/pages/PreiseSections';

export default function PreisePage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const openInquiry = (vehicleName = null) => {
    setSelectedVehicle(vehicleName);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white">
      <Header onOpenInquiry={() => openInquiry()} />

      <main className="flex-1 w-full">
        <PreiseSections onOpenInquiry={openInquiry} />
      </main>

      <Footer />
      <ScrollToTopButton />

      <InquiryModal
        isOpen={inquiryOpen}
        initialVehicle={selectedVehicle}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
