'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { clinicData } from '../app/data';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Treatments', href: '/#treatments' },
    { name: 'AI Triage Tool', href: '/#ai-guide' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#006D77] rounded-lg p-1">
            <div className="w-10 h-10 rounded-xl bg-[#006D77] text-white flex items-center justify-center font-bold text-xl shadow-md group-hover:bg-[#00545C] transition-colors">
              B
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-gray-900 block leading-tight">{clinicData.name}</span>
              <span className="text-xs font-medium text-[#006D77] tracking-wider uppercase block">Carlton Dental Clinic</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-semibold text-gray-700 hover:text-[#006D77] transition-colors py-2">
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a href={`tel:${clinicData.phone.replace(/[^0-9]/g, '')}`} className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-[#006D77] border border-gray-200 rounded-lg hover:border-[#006D77] transition-all min-h-[44px]">
              <Phone className="w-4 h-4 text-[#006D77]" />
              <span>{clinicData.phone}</span>
            </a>
            <Link href="/book" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[#006D77] text-white hover:bg-[#00545C] shadow-sm transition-all min-h-[44px]">
              <Calendar className="w-4 h-4" />
              <span>Book Online</span>
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <Link href="/book" className="px-3 py-2 rounded-lg text-xs font-bold bg-[#006D77] text-white hover:bg-[#00545C] min-h-[44px] flex items-center">
              Book
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} type="button" className="p-2.5 rounded-lg text-gray-700 hover:bg-gray-100 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Toggle navigation menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="px-3 py-3 rounded-lg text-base font-semibold text-gray-800 hover:bg-[#E6F3F5] hover:text-[#00545C] transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}