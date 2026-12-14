'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';
import { VerfuegbarkeitSections } from '@/components/pages/VerfuegbarkeitSections';

export default function VerfuegbarkeitskalenderPage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const openInquiry = (vehicleTitle = null) => {
    setSelectedVehicle(vehicleTitle);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white">
      <Header onOpenInquiry={() => openInquiry()} />

      <main className="flex-1 w-full">
        <VerfuegbarkeitSections onOpenInquiry={openInquiry} />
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
