'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';
import { FahrzeugvorstellungSections } from '@/components/pages/FahrzeugvorstellungSections';

export default function FahrzeugvorstellungPage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const openInquiry = (vehicleTitle = null) => {
    setSelectedVehicle(vehicleTitle);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#F4F2E6]/35">
      <Header onOpenInquiry={() => openInquiry()} />

      <main className="flex-1 w-full">
        <FahrzeugvorstellungSections onOpenInquiry={openInquiry} />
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
