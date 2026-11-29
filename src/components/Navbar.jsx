import React from 'react';

const NAV_ITEMS = [
  { id: 'inspeksi', label: 'Inspeksi cepat' },
  { id: 'konsultasi', label: 'Konsultasi terarah' },
  { id: 'aturan', label: 'Buku aturan' },
];

export default function Navbar({ activeTab, onNavigate }) {
  return (
    <header className="no-print border-b border-white/20 bg-[#0F223D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('inspeksi')}
          className="flex items-center gap-3 text-left cursor-pointer group focus:outline-none"
          aria-label="Kembali ke beranda BijakHP"
        >
          {/* Logo utama BijakHP */}
          <img
            src="/logoBiHa.png"
            alt="Logo BijakHP"
            className="w-10 h-10 object-contain border border-white/25 bg-[#081324] shrink-0"
          />
          <span className="font-display text-2xl font-extrabold tracking-tight leading-none uppercase">
            <span className="text-white">BIJAK</span>
            <span className="text-[#E6192E]">/</span>
            <span className="text-white">HP</span>
          </span>
        </button>

        <nav className="flex items-center gap-4 sm:gap-7 h-full" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`h-full flex items-center text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-white border-[#E6192E]'
                    : 'text-[#CBD5E1] border-transparent hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
