'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { clinicData } from './data';
import AiSymptomChecker from '../components/AiSymptomChecker';
import {
  Calendar,
  Phone,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  CheckCircle2,
  HeartHandshake,
  ArrowRight,
  ChevronDown,
  Activity,
  Smile,
  Award,
  Zap,
} from 'lucide-react';

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const patientReviews = [
    {
      name: "Sarah M.",
      location: "Carlton",
      rating: 5,
      date: "October 2026",
      comment: "I haven't visited a dentist in five years due to severe dental anxiety. Dr. AL and the Carlton team were so kind, gentle, and explained every single step before touching a tooth. Cannot recommend them enough!",
    },
    {
      name: "David P.",
      location: "Parkville",
      rating: 5,
      date: "September 2026",
      comment: "Had an awful toothache on a Saturday morning. Brightside held an emergency slot and had me pain-free within 45 minutes. Super transparent about costs and HICAPS claimed directly on the spot.",
    },
    {
      name: "Elena T. & Family",
      location: "Carlton North",
      rating: 5,
      date: "August 2026",
      comment: "Took both my kids (aged 5 and 8) for their regular cleans. Dr. SK was fantastic with them — totally engaging and fun. Plus it was 100% bulk-billed under Medicare CDBS!",
    },
  ];

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F3F5] text-[#00545C] text-xs font-bold tracking-wide border border-[#C2E3E8]">
                <Sparkles className="w-4 h-4 text-[#006D77]" />
                <span>Now Welcoming New Patients in Carlton & Melbourne</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-950 tracking-tight leading-[1.15]">
                Gentle, thoughtful dental care in the heart of <span className="text-[#006D77]">Carlton</span>.
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
                Experience calm, unhurried dentistry on Lygon Street. From gentle check-ups and clear aligners to same-day emergency relief, we put your comfort first.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/book"
                  id="hero-book-btn"
                  className="px-8 py-4 rounded-xl font-bold text-base text-white bg-[#006D77] hover:bg-[#00545C] shadow-lg shadow-[#006D77]/20 transition-all flex items-center justify-center gap-2 text-center"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Online Today</span>
                </Link>

                <a
                  href={`tel:${clinicData.phone.replace(/[^0-9]/g, '')}`}
                  id="hero-call-btn"
                  className="px-6 py-4 rounded-xl font-bold text-base text-gray-800 bg-white hover:bg-gray-50 border border-gray-300 hover:border-[#006D77] transition-all flex items-center justify-center gap-2 text-center shadow-sm"
                >
                  <Phone className="w-5 h-5 text-[#006D77]" />
                  <span>{clinicData.phone}</span>
                </a>

                <a
                  href="#ai-guide"
                  className="px-5 py-4 rounded-xl font-semibold text-sm text-[#00545C] bg-[#E6F3F5] hover:bg-[#C2E3E8]/60 transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <Sparkles className="w-4 h-4 text-[#006D77]" />
                  <span>AI Symptom Guide</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-gray-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-gray-700">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400 flex-shrink-0" />
                  <span>4.9★ Carlton Rated</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#006D77] flex-shrink-0" />
                  <span>Instant HICAPS Rebates</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#006D77] flex-shrink-0" />
                  <span>Same-Day Emergency</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006D77] flex-shrink-0" />
                  <span>Medicare CDBS Bulk Bill</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Image Frame */}
                <div className="relative h-[430px] sm:h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <Image
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
                    alt="Brightside Dental modern tranquil operatory in Carlton"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
                  
                  {/* Floating badge inside image */}
                  <div className="absolute bottom-5 left-5 right-5 text-white p-4 rounded-2xl bg-gray-900/80 backdrop-blur-md border border-white/20">
                    <p className="text-sm font-bold text-white flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#2A9D8F]" />
                      <span>Level 1, 242 Lygon Street, Carlton</span>
                    </p>
                    <p className="text-xs text-gray-300 mt-1">Steps from Melbourne University & Lygon St tram stops</p>
                  </div>
                </div>

                {/* Floating pill badge top right */}
                <div className="absolute -top-4 -right-4 bg-white px-4 py-2.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-extrabold text-[#006D77] block">Open Today</span>
                    <span className="text-xs font-bold text-gray-900">8:00 AM – 6:00 PM</span>
                  </div>
                </div>

                {/* Floating satisfaction badge bottom left */}
                <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-white p-3.5 rounded-2xl shadow-xl border border-gray-100 items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F3F5] text-[#00545C] flex items-center justify-center font-black text-lg">
                    ★
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">350+ Happy Patients</div>
                    <div className="text-[11px] text-gray-500">Gentle & Pain-Managed Care</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Carlton Chooses Brightside */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] bg-[#E6F3F5] px-3.5 py-1 rounded-full">
            The Brightside Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mt-3 tracking-tight">
            Dentistry designed to feel relaxed and completely unhurried.
          </h2>
          <p className="text-base text-gray-600 mt-3">
            We understand that a dental visit can feel intimidating. Here is how we make your experience in our Carlton practice genuinely comfortable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#E6F3F5] text-[#006D77] flex items-center justify-center mb-5">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Anxiety-Free Environment</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ceiling-mounted entertainment, noise-cancelling headphones, gentle numbing gels, and a stop-signal anytime you need a breather.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#E6F3F5] text-[#006D77] flex items-center justify-center mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Upfront Transparent Costs</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Zero billing surprises. We provide detailed printed or digital treatment quotes with clear health fund item codes before starting care.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#E6F3F5] text-[#006D77] flex items-center justify-center mb-5">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Low-Radiation Digital Scans</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ultra-fast 3D digital impressions and low-radiation radiography so you can view high-definition images alongside your dentist.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#E6F3F5] text-[#006D77] flex items-center justify-center mb-5">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Same-Day Emergency Relief</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Dedicated emergency triage slots reserved every morning and afternoon for acute toothaches, chipped crowns, or accidents.
            </p>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section id="treatments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] bg-[#E6F3F5] px-3.5 py-1 rounded-full">
              Clinical Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mt-3 tracking-tight">
              Comprehensive dental care for your whole family.
            </h2>
            <p className="text-base text-gray-600 mt-2">
              From preventive hygiene cleans to modern orthodontic clear aligners and emergency care.
            </p>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-[#006D77] text-white hover:bg-[#00545C] transition-all self-start md:self-auto shadow-sm"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinicData.treatments.map((treatment) => (
            <div
              key={treatment.slug}
              className="group bg-white rounded-3xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                <Image
                  src={treatment.image}
                  alt={treatment.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-[#00545C] shadow-md">
                  From ${treatment.fromPrice}*
                </div>
                <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold text-white flex items-center gap-1 shadow-md">
                  <Clock className="w-3.5 h-3.5 text-teal-300" />
                  <span>{treatment.time}</span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#006D77] transition-colors">
                    {treatment.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                    {treatment.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="text-sm font-bold text-[#006D77] hover:underline flex items-center gap-1"
                  >
                    <span>View details</span>
                    <ChevronDown className="w-4 h-4 -rotate-90" />
                  </Link>

                  <Link
                    href={`/book?treatment=${treatment.slug}`}
                    className="px-4 py-2 rounded-lg text-xs font-bold bg-[#E6F3F5] text-[#00545C] hover:bg-[#006D77] hover:text-white transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-500 italic text-center mt-6">
          *AHPRA Compliance Notice: Treatment pricing is an indicative guide. Definite clinical recommendations require an in-person diagnostic evaluation.
        </p>
      </section>

      {/* Interactive AI Triage Navigator Section */}
      <section id="ai-guide" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] bg-[#E6F3F5] px-3.5 py-1 rounded-full">
              Smart Patient Tool
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              Not sure which appointment to choose?
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Whether you are suffering from sudden molar pain, wondering about teeth whitening safety, or curious if clear aligners can close a gap — type your symptoms in plain English.
            </p>
            <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-2 text-xs text-gray-600">
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#006D77]" />
                <span>Instant smart triage suggestions</span>
              </div>
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#006D77]" />
                <span>Estimated appointment durations</span>
              </div>
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#006D77]" />
                <span>Direct single-click slot reservation</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AiSymptomChecker />
          </div>
        </div>
      </section>

      {/* Meet The Dentists */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] bg-[#E6F3F5] px-3.5 py-1 rounded-full">
            Experienced Clinicians
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mt-3 tracking-tight">
            Meet your Carlton dental team.
          </h2>
          <p className="text-base text-gray-600 mt-2">
            AHPRA registered practitioners committed to respectful communication, gentle methods, and ongoing clinical education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clinicData.dentists.map((dentist) => (
            <div
              key={dentist.id}
              className="bg-white rounded-3xl p-8 border border-gray-200/90 shadow-sm flex flex-col sm:flex-row items-start gap-6 hover:shadow-md transition-shadow"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00545C] to-[#006D77] text-white font-extrabold text-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                {dentist.initials}
              </div>
              <div className="space-y-3 flex-grow">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{dentist.name}</h3>
                  <p className="text-sm font-bold text-[#006D77]">{dentist.title}</p>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">{dentist.credentials}</p>
                </div>
                <div className="text-xs font-semibold text-gray-700 bg-[#FAF8F5] px-3 py-1.5 rounded-lg border border-gray-200/60 inline-block">
                  Special focus: {dentist.focus}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {dentist.bio}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/book`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006D77] hover:text-[#00545C] hover:underline"
                  >
                    <span>Book with {dentist.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Patient Reviews / Testimonials */}
      <section className="bg-gradient-to-b from-[#FAF8F5] to-white py-16 border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-1 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">
              Trusted by patients across Carlton and Inner Melbourne
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Genuine feedback from locals who value gentle hands and transparent explanations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {patientReviews.map((review, idx) => (
              <div
                key={idx}
                className="bg-white p-7 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-gray-900 block">{review.name}</span>
                    <span className="text-gray-500">{review.location}</span>
                  </div>
                  <span className="text-gray-400">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Clinic Info: Location, Hours, HICAPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Hours & Emergency Protocol */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F3F5] text-[#006D77] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Practice Operating Hours</h3>
                  <p className="text-xs text-gray-500">Flexible early mornings and Saturday bookings</p>
                </div>
              </div>

              <div className="space-y-3 divide-y divide-gray-100 text-sm">
                {clinicData.hours.map((h, i) => (
                  <div key={i} className="pt-3 first:pt-0 flex items-center justify-between">
                    <span className="font-semibold text-gray-800">{h.day}</span>
                    <span className="text-gray-600 font-mono text-xs">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#E6F3F5] border border-[#C2E3E8] text-xs text-[#003B40] space-y-1">
              <strong className="block text-sm font-bold text-[#00545C]">Emergency Dental On-Call</strong>
              <p>Experiencing acute dental trauma or severe swelling after hours? Call our dedicated triage line at <strong>{clinicData.phone}</strong>.</p>
            </div>
          </div>

          {/* Location & Health Funds */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F3F5] text-[#006D77] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Finding Our Carlton Clinic</h3>
                  <p className="text-xs text-gray-500">Level 1, 242 Lygon Street, Carlton VIC 3053</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <p>
                  We are conveniently situated on iconic Lygon Street between Grattan and Elgin Streets, easily accessible by public transport:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs">
                  <li><strong>Tram Routes 1 & 6:</strong> Stop 112 (Lygon St / Elgin St) directly outside.</li>
                  <li><strong>Melbourne Uni Precinct:</strong> Just 5 minutes walk from the Parkville campus.</li>
                  <li><strong>Parking:</strong> Metered 1-hr and 2-hr parking along Lygon & Drummond Streets.</li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-gray-700 space-y-1.5">
              <strong className="block text-sm font-bold text-gray-900">HICAPS Instant Health Fund Claiming</strong>
              <p className="text-gray-600">
                Swipe your card at reception to instantly claim your rebate for Bupa, Medibank, HCF, CBHS, NIB, Australian Unity, and all health insurers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] bg-[#E6F3F5] px-3.5 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-3xl font-extrabold text-gray-950 mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Clear information on fees, health funds, anxious patient protocols, and appointments.
          </p>
        </div>

        <div className="space-y-3">
          {clinicData.faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full py-5 px-6 text-left font-bold text-gray-900 flex items-center justify-between gap-4 hover:text-[#006D77] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-[#006D77]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#FAF8F5]/60 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#003B40] via-[#00545C] to-[#006D77] text-white rounded-3xl p-8 sm:p-14 shadow-xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="px-3.5 py-1 rounded-full bg-white/10 text-teal-200 text-xs font-bold uppercase tracking-wider border border-white/20">
              Your Smile In Gentle Hands
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready for a calmer, patient-paced dental visit?
            </h2>
            <p className="text-teal-100 text-base max-w-xl mx-auto">
              Book your comprehensive check-up or consultation online in under 2 minutes. We look forward to meeting you on Lygon Street.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 relative z-10">
            <Link
              href="/book"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base bg-white text-[#003B40] hover:bg-[#F0F9FA] shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5 text-[#006D77]" />
              <span>Book Appointment Online</span>
            </Link>

            <a
              href={`tel:${clinicData.phone.replace(/[^0-9]/g, '')}`}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base bg-transparent hover:bg-white/10 border border-white/40 text-white transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 text-teal-300" />
              <span>Call Reception: {clinicData.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}