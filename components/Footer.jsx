import Link from 'next/link';
import { clinicData } from '../app/data';
import { ShieldCheck, MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#006D77] text-white flex items-center justify-center font-bold text-lg">B</div>
              <span className="text-xl font-bold tracking-tight text-white">{clinicData.name}</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Gentle, patient-centred dental care in Carlton and inner Melbourne.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-gray-800 text-xs text-teal-300 font-medium border border-gray-700">
              <ShieldCheck className="w-4 h-4" />
              <span>AHPRA Compliant Clinical Standard</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-4">Treatments</h3>
            <ul className="space-y-2.5 text-sm">
              {clinicData.treatments.map((t) => (
                <li key={t.slug}>
                  <Link href={`/treatments/${t.slug}`} className="hover:text-teal-400 transition-colors">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-4">Practice Location</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0 mt-1" />
                <span>{clinicData.address.street},<br />{clinicData.address.suburb} {clinicData.address.state} {clinicData.address.postcode}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>{clinicData.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                <div><p>Mon–Fri: 8am – 6pm</p><p>Sat: 8:30am – 2pm</p></div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-4">HICAPS & Health Funds</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Instant claims with on-site HICAPS. We accept Medibank, Bupa, CBHS, HCF, NIB, and all Australian funds.
            </p>
            <div className="p-3 bg-gray-800/80 rounded-lg border border-gray-700 text-xs text-gray-300">
              <strong className="text-white block mb-1">Emergency Protocols</strong>
              Same-day appointments held daily for trauma and pain relief.
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p className="text-center md:text-left">
            Concept build by{' '}
            <Link href="https://buildfirstsite.com/" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline font-medium inline-flex items-center gap-1">
              Build First Site <ExternalLink className="w-3 h-3" />
            </Link>
            {' '}— not a real business. Not client work. All clinical staff details are fictitious.
          </p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact Carlton</Link>
            <Link href="/book" className="hover:text-white transition-colors">Book Online</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}