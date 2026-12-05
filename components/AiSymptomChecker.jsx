'use client';
import { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AiSymptomChecker() {
  const [symptom, setSymptom] = useState('');
  const [result, setResult] = useState(null);
  const [isAnalysing, setIsAnalysing] = useState(false);

  const handleAnalyse = (e) => {
    e.preventDefault();
    if (!symptom) return;
    setIsAnalysing(true);
    setResult(null);

    setTimeout(() => {
      let rec = {
        title: "Routine Examination & Professional Assessment",
        urgency: "Standard Booking",
        slug: "check-up-and-clean",
        guide: "Our dentists will perform visual and digital radiograph assessments to review tooth structure and gum pocket depths.",
        estimatedTime: "45–60 mins"
      };

      const lower = symptom.toLowerCase();
      if (lower.includes('pain') || lower.includes('ache') || lower.includes('broken') || lower.includes('swell') || lower.includes('emergency')) {
        rec = {
          title: "Immediate Emergency Triage & Pain Relief",
          urgency: "Same-Day Priority Slot Recommended",
          slug: "emergency-dental",
          guide: "Symptoms involving acute discomfort or tissue swelling warrant prompt assessment. We recommend reserving an emergency slot for tooth stabilisation.",
          estimatedTime: "30–45 mins"
        };
      } else if (lower.includes('whiten') || lower.includes('yellow') || lower.includes('stain')) {
        rec = {
          title: "Professional Whitening Consultation",
          urgency: "Elective Care",
          slug: "teeth-whitening",
          guide: "For surface discolouration, we evaluate oral health suitability before prescribing custom-tray or in-chair medical-grade whitening.",
          estimatedTime: "60 mins"
        };
      } else if (lower.includes('crooked') || lower.includes('straight') || lower.includes('align') || lower.includes('gap')) {
        rec = {
          title: "Clear Aligners 3D Scan & Digital Mapping",
          urgency: "Elective Consultation",
          slug: "clear-aligners",
          guide: "A high-precision 3D scan can determine whether your alignment concerns can be corrected with clear removable orthotics.",
          estimatedTime: "45 mins"
        };
      }

      setResult(rec);
      setIsAnalysing(false);
    }, 700);
  };

  return (
    <div className="bg-gradient-to-br from-[#003B40] to-[#006D77] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      <div className="max-w-2xl relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00545C] border border-[#2A9D8F]/40 text-[#E6F3F5] text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Interactive AI Treatment Navigator</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Unsure which appointment you need?</h2>
        <p className="text-[#E6F3F5] text-sm sm:text-base leading-relaxed mb-6">
          Describe what you are experiencing in plain terms. Our smart triage assistant suggests the most appropriate consultation type.
        </p>

        <form onSubmit={handleAnalyse} className="space-y-4">
          <input
            type="text"
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
            placeholder="e.g., Sharp sensitivity to cold water on upper right molar..."
            className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-[#2A9D8F]/40 text-white placeholder-[#E6F3F5]/60 focus:outline-none focus:ring-2 focus:ring-[#C2E3E8] text-sm"
            required
          />
          <button
            type="submit"
            disabled={isAnalysing || !symptom.trim()}
            className="w-full sm:w-auto py-3.5 px-8 rounded-xl font-bold text-sm bg-white text-[#003B40] hover:bg-[#F0F9FA] transition-all flex items-center justify-center gap-2 min-h-[44px] shadow-lg"
          >
            {isAnalysing ? "Analysing..." : "Run AI Triage Check"}
          </button>
        </form>

        {result && (
          <div className="mt-6 p-5 rounded-2xl bg-white text-gray-900 shadow-xl animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-wider text-[#006D77] block mb-1">Suggested Appointment</span>
            <h4 className="text-lg font-bold text-gray-900">{result.title}</h4>
            <p className="text-sm text-gray-600 mt-2">{result.guide}</p>
            <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
              <span className="text-xs text-gray-500 font-medium">Estimated duration: <strong>{result.estimatedTime}</strong></span>
              <Link href="/book" className="px-4 py-2 text-xs font-bold text-white bg-[#006D77] hover:bg-[#00545C] rounded-lg transition-colors flex items-center gap-1">
                <span>Book This Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}