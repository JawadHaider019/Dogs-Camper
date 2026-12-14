'use client';

import React from 'react';
import { FileEdit } from 'lucide-react';

export function AdminEditPill({ onClick, label }) {
  return (
    <div className="pointer-events-auto absolute top-4 right-4 z-30">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#242E05]/95 hover:bg-[#384808] text-white border border-[#A09048] shadow-2xl backdrop-blur-md font-spartan font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-105 cursor-pointer"
      >
        <span className="w-5 h-5 rounded-full bg-[#889028] text-white flex items-center justify-center shrink-0">
          <FileEdit className="w-3 h-3" />
        </span>
        <span>{label}</span>
      </button>
    </div>
  );
}
