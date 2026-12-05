import Link from 'next/link';

export default function DemoBanner() {
  return (
    <aside aria-label="Demonstration Notice" className="bg-[#003B40] text-[#E6F3F5] text-xs sm:text-sm py-2 px-4 text-center border-b border-[#00545C] tracking-wide">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        <span>
          Concept build by{' '}
          <Link href="https://buildfirstsite.com/" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-white transition-colors">
            Build First Site
          </Link>
          {' '}— not a real business. Not client work. For portfolio demonstration purposes only.
        </span>
      </div>
    </aside>
  );
}