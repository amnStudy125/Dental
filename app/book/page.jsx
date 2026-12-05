'use client';
import { useState } from 'react';
import Link from 'next/link';
import { clinicData } from '../data';
import { Clock, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

const mockSlots = ["9:00 AM", "10:15 AM", "11:30 AM", "2:00 PM", "3:15 PM", "4:30 PM"];
const mockDates = [
  { day: "Mon", date: "4 Nov", full: "Monday, 4 November 2026" },
  { day: "Tue", date: "5 Nov", full: "Tuesday, 5 November 2026" },
  { day: "Wed", date: "6 Nov", full: "Wednesday, 6 November 2026" },
  { day: "Thu", date: "7 Nov", full: "Thursday, 7 November 2026" },
  { day: "Fri", date: "8 Nov", full: "Friday, 8 November 2026" },
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedTreatment, setSelectedTreatment] = useState(clinicData.treatments[0].slug);
  const [selectedDentist, setSelectedDentist] = useState(clinicData.dentists[0].id);
  const [selectedDate, setSelectedDate] = useState(mockDates[0].full);
  const [selectedTime, setSelectedTime] = useState(mockSlots[1]);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', phone: '', email: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentTreatment = clinicData.treatments.find(t => t.slug === selectedTreatment);
  const currentDentist = clinicData.dentists.find(d => d.id === selectedDentist);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="text-center max-w-xl mx-auto mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">Reserve an appointment</h1>
        <p className="text-sm text-gray-600 mt-2">Carlton clinic 3-step online scheduling engine.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-md">
        {isSubmitted ? (
          <div className="text-center py-8 space-y-6">
            <CheckCircle2 className="w-16 h-16 text-[#006D77] mx-auto" />
            <h2 className="text-2xl font-extrabold text-gray-900">Booking simulated successfully!</h2>
            <p className="text-sm text-gray-600">Demo only — nothing was sent over the network.</p>
            <div className="bg-[#FAF8F5] rounded-2xl p-6 max-w-md mx-auto text-left border text-sm space-y-2">
              <p><strong>Patient:</strong> {formData.firstName} {formData.lastName}</p>
              <p><strong>Treatment:</strong> {currentTreatment?.name}</p>
              <p><strong>Dentist:</strong> {currentDentist?.name} ({currentDentist?.credentials})</p>
              <p><strong>Slot:</strong> {selectedDate} at {selectedTime}</p>
            </div>
            <button onClick={() => { setIsSubmitted(false); setStep(1); }} className="px-6 py-3 rounded-xl bg-[#006D77] text-white font-bold text-sm">
              Restart Demo
            </button>
          </div>
        ) : (
          <div>
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="font-bold text-gray-900">1. Select Treatment</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {clinicData.treatments.map((t) => (
                    <button key={t.slug} type="button" onClick={() => setSelectedTreatment(t.slug)} className={`p-4 rounded-xl border text-left ${selectedTreatment === t.slug ? 'border-[#006D77] bg-[#E6F3F5] ring-2 ring-[#006D77]' : 'border-gray-200'}`}>
                      <div className="font-bold text-gray-900">{t.name}</div>
                      <div className="text-xs text-gray-500">From ${t.fromPrice} · {t.time}</div>
                    </button>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 pt-4">2. Select Practitioner</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {clinicData.dentists.map((d) => (
                    <button key={d.id} type="button" onClick={() => setSelectedDentist(d.id)} className={`p-4 rounded-xl border text-left flex items-center gap-3 ${selectedDentist === d.id ? 'border-[#006D77] bg-[#E6F3F5] ring-2 ring-[#006D77]' : 'border-gray-200'}`}>
                      <div className="w-10 h-10 rounded-full bg-[#00545C] text-white font-bold flex items-center justify-center text-sm">{d.initials}</div>
                      <div>
                        <div className="font-bold text-gray-900">{d.name}</div>
                        <div className="text-xs text-[#006D77]">{d.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setStep(2)} className="mt-4 px-6 py-3 bg-[#006D77] text-white font-bold rounded-xl flex items-center gap-2 ml-auto">
                  <span>Next: Choose Time</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="font-bold text-gray-900">Select Date & Time</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {mockDates.map((d) => (
                    <button key={d.date} type="button" onClick={() => setSelectedDate(d.full)} className={`p-3 rounded-xl border text-center ${selectedDate === d.full ? 'bg-[#006D77] text-white' : 'border-gray-200'}`}>
                      <span className="block text-xs uppercase">{d.day}</span>
                      <span className="block text-sm font-bold">{d.date}</span>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {mockSlots.map((s) => (
                    <button key={s} type="button" onClick={() => setSelectedTime(s)} className={`p-3 rounded-xl border font-bold flex items-center justify-center gap-2 ${selectedTime === s ? 'bg-[#006D77] text-white' : 'border-gray-200'}`}>
                      <Clock className="w-4 h-4" />
                      <span>{s}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(1)} className="px-5 py-3 border border-gray-300 rounded-xl font-bold flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="px-6 py-3 bg-[#006D77] text-white font-bold rounded-xl flex items-center gap-2">
                    Next: Patient Info <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }} className="space-y-4">
                <h3 className="font-bold text-gray-900">Your Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required placeholder="First Name" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="p-3 border rounded-xl" />
                  <input required placeholder="Last Name" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="p-3 border rounded-xl" />
                  <input required type="tel" placeholder="Mobile Number (04xx xxx xxx)" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="p-3 border rounded-xl" />
                  <input required type="email" placeholder="Email Address" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="p-3 border rounded-xl" />
                </div>
                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(2)} className="px-5 py-3 border border-gray-300 rounded-xl font-bold flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button type="submit" className="px-8 py-3 bg-[#006D77] text-white font-bold rounded-xl shadow-md">
                    Confirm Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}