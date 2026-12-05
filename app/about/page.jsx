import Image from 'next/image';
import { clinicData } from '../data';
import { Accessibility, Check } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] bg-[#E6F3F5] px-3 py-1 rounded-full">Carlton Clinic</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950">Patient-paced dental care in Carlton.</h1>
          <p className="text-base text-gray-600 leading-relaxed">
            Located on Lygon Street, Brightside Dental provides calm, unhurried general and preventive dentistry designed for peace of mind.
          </p>
        </div>
        <div className="lg:col-span-5 relative h-80 rounded-3xl overflow-hidden shadow-lg border border-gray-200">
          <Image src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80" alt="Carlton dental room" fill className="object-cover" />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Our Clinical Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clinicData.dentists.map((d) => (
            <div key={d.id} className="bg-white p-6 rounded-2xl border border-gray-200 flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#00545C] text-white font-bold text-lg flex items-center justify-center flex-shrink-0">{d.initials}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{d.name}</h3>
                <p className="text-xs text-[#006D77] font-semibold">{d.title}</p>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{d.credentials}</p>
                <p className="text-xs text-gray-600 mt-2">{d.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}