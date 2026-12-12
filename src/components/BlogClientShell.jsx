'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';

export function BlogClientShell({ children }) {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white">
      <Header onOpenInquiry={() => setInquiryOpen(true)} />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
      <ScrollToTopButton />
      <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}
