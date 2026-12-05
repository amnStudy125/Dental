import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { clinicData } from '../../data';
import { Clock, Calendar, ArrowLeft, ShieldAlert } from 'lucide-react';

export function generateStaticParams() {
  return clinicData.treatments.map((t) => ({ slug: t.slug }));
}

export default function TreatmentDetail({ params }) {
  const treatment = clinicData.treatments.find((t) => t.slug === params.slug);
  if (!treatment) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <Link href="/#treatments" className="inline-flex items-center gap-2 text-sm font-semibold text-[#006D77] hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to all treatments</span>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-4">
          <span className="px-3 py-1 rounded-full bg-[#E6F3F5] text-[#00545C] text-xs font-semibold">General & Restorative</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950">{treatment.name}</h1>
          <p className="text-base text-gray-600 leading-relaxed">{treatment.summary}</p>
          <div className="flex gap-4 pt-2">
            <div className="p-3 bg-white rounded-xl border border-gray-200">
              <span className="text-xs text-gray-500 block">Consultation Guide</span>
              <span className="text-lg font-bold text-[#00545C]">From ${treatment.fromPrice}*</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-gray-200 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#006D77]" />
              <div>
                <span className="text-xs text-gray-500 block">Approx. Time</span>
                <span className="text-sm font-bold text-gray-900">{treatment.time}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 relative h-72 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
          <Image src={treatment.image} alt={treatment.alt} fill className="object-cover" />
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3">
        <h2 className="text-xl font-bold text-gray-900">Who This Treatment Suits</h2>
        <p className="text-gray-600 text-sm leading-relaxed">{treatment.whoItsFor}</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">What to Expect During Your Visit</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {treatment.steps.map((step, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#E6F3F5] text-[#00545C] flex items-center justify-center font-bold text-xs flex-shrink-0">{idx + 1}</div>
              <p className="text-sm text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#E6F3F5] border border-[#C2E3E8] p-6 rounded-2xl space-y-2">
        <h3 className="text-base font-bold text-[#003B40] flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#006D77]" />
          <span>Recommended Aftercare</span>
        </h3>
        <p className="text-sm text-[#00545C]">{treatment.aftercare}</p>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-xs text-gray-500 italic max-w-lg">*AHPRA Notice: Final treatment costs depend upon comprehensive clinical examination.</p>
        <Link href="/book" className="px-8 py-3.5 rounded-xl font-bold text-white bg-[#006D77] hover:bg-[#00545C] flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>Book for {treatment.name}</span>
        </Link>
      </div>
    </div>
  );
}