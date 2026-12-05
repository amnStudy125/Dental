'use client';
import { useState } from 'react';
import { clinicData } from '../data';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950">Contact Brightside Dental</h1>
        <p className="text-sm text-gray-600 mt-2">Level 1, 242 Lygon Street, Carlton VIC 3053</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-200">
          {sent ? (
            <p className="text-green-700 font-bold py-8 text-center">Demo message recorded — nothing was sent!</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <h3 className="font-bold text-lg text-gray-900">Send an Enquiry</h3>
              <input required placeholder="Your Name" className="w-full p-3 border rounded-xl" />
              <input required type="email" placeholder="Email Address" className="w-full p-3 border rounded-xl" />
              <textarea required rows="4" placeholder="How can we help?" className="w-full p-3 border rounded-xl" />
              <button type="submit" className="w-full py-3 bg-[#006D77] text-white font-bold rounded-xl flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          )}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-200 space-y-4 text-sm text-gray-700">
          <h3 className="font-bold text-lg text-gray-900">Clinic Details</h3>
          <p><MapPin className="inline w-4 h-4 text-[#006D77] mr-2" />{clinicData.address.street}, {clinicData.address.suburb} {clinicData.address.state} {clinicData.address.postcode}</p>
          <p><Phone className="inline w-4 h-4 text-[#006D77] mr-2" />{clinicData.phone}</p>
          <p><Mail className="inline w-4 h-4 text-[#006D77] mr-2" />{clinicData.email}</p>
          <div className="pt-2 border-t">
            <strong className="block mb-1">Hours:</strong>
            {clinicData.hours.map((h, i) => <p key={i} className="text-xs">{h.day}: {h.time}</p>)}
          </div>
        </div>
      </div>
    </div>
  );
}