export const clinicData = {
  name: "Brightside Dental",
  tagline: "Gentle, thoughtful dental care in Carlton",
  phone: "(03) 9347 8820",
  email: "hello@brightsidedental-demo.com.au",
  address: {
    street: "Level 1, 242 Lygon Street",
    suburb: "Carlton",
    state: "VIC",
    postcode: "3053",
    country: "AU"
  },
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { day: "Saturday", time: "8:30 AM – 2:00 PM" },
    { day: "Sunday & Public Holidays", time: "Closed (Emergency on-call)" },
  ],
  dentists: [
    {
      id: "dr-al",
      name: "Dr. A. L.",
      title: "Principal General Dentist",
      credentials: "BDS (Melb), Member ADA",
      initials: "AL",
      focus: "Preventive care, clear aligner therapy & restorative care",
      bio: "Over 14 years supporting Carlton families with clear communication and gentle clinical techniques."
    },
    {
      id: "dr-sk",
      name: "Dr. S. K.",
      title: "Associate Dentist",
      credentials: "DDS (Syd), Member ADA",
      initials: "SK",
      focus: "Endodontics, emergency relief & pediatric dental care",
      bio: "Dedicated to anxious patients and pediatric consultations with an emphasis on calm, pain-managed care."
    }
  ],
  treatments: [
    {
      slug: "check-up-and-clean",
      name: "Comprehensive Check-up & Clean",
      summary: "Gentle ultrasonic clean, low-radiation digital x-rays, and soft-tissue examination.",
      fromPrice: 195,
      time: "45–60 mins",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
      alt: "Clean modern dental operatory chair overlooking natural garden light",
      whoItsFor: "Adults and teenagers due for their bi-annual dental check-up or seeking an assessment of gum health.",
      steps: [
        "Digital low-dose bite-wing radiographs and intraoral photography",
        "Gentle ultrasonic scale and plaque removal",
        "Enamel polish and topical remineralising fluoride treatment",
        "Clear discussion of findings with photos displayed on chairside monitors"
      ],
      aftercare: "Refrain from eating hot or staining food for 30 minutes following topical fluoride application.",
      faq: [
        { q: "Can I claim this on my private health fund?", a: "Yes. We offer on-the-spot HICAPS claims for all major Australian funds." }
      ]
    },
    {
      slug: "composite-fillings",
      name: "Tooth-Coloured Composite Fillings",
      summary: "Biocompatible resin restorations matched to your tooth shade to restore form and comfort.",
      fromPrice: 180,
      time: "30–45 mins",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
      alt: "Dental equipment set prepared on sterile tray with precision handpieces",
      whoItsFor: "Patients with mild decay, minor chipping, or leaking older restorations.",
      steps: [
        "Gentle local anaesthesia with slow-delivery buffering for comfort",
        "Conservative removal of decayed enamel",
        "Layered placement of shade-matched dental composite resin",
        "High-gloss polish and precise bite check"
      ],
      aftercare: "You can eat immediately once anaesthesia wears off. Avoid hard foods for 24 hours.",
      faq: [
        { q: "Will the filling match my natural teeth?", a: "We match composite resins under natural daylight LED lighting." }
      ]
    },
    {
      slug: "teeth-whitening",
      name: "Professional Dental Whitening",
      summary: "Supervised custom-tray take-home systems and in-chair treatments using regulated bleaching agents.",
      fromPrice: 380,
      time: "60 mins (in-chair) or take-home kit",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
      alt: "Dentist carefully examining shade guide tabs under surgical lighting",
      whoItsFor: "Adults seeking to lighten extrinsic staining caused by coffee, tea, red wine, or normal aging.",
      steps: [
        "Pre-whitening oral exam to ensure healthy gums",
        "Custom vacuum-formed oral trays made from 3D intraoral scans",
        "Application of regulated carbamide or hydrogen peroxide gel",
        "Desensitising remineralisation treatment"
      ],
      aftercare: "Follow a 'white diet' (avoid coffee, soy sauce, and red sauces) for 48 hours.",
      faq: [
        { q: "Are whitening results permanent?", a: "Most patients maintain their shade with a 2-night top-up every 6–12 months." }
      ]
    },
    {
      slug: "clear-aligners",
      name: "Clear Orthodontic Aligners",
      summary: "Discreet, removable clear plastic trays engineered to guide tooth alignment gradually.",
      fromPrice: 2800,
      time: "Comprehensive 45-min consultation",
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
      alt: "Set of clear transparent dental orthodontic aligners on a clinic desk",
      whoItsFor: "Adults and teens looking to correct mild crowding, spacing, or bite alignment without fixed metal brackets.",
      steps: [
        "Full 3D intraoral scan (no messy impression trays)",
        "Digital simulation mapping projected micro-movements stage by stage",
        "Fitting custom aligners and guidance on daily wear schedules (20–22 hours/day)",
        "Scheduled check-ins every 6–8 weeks to monitor progress"
      ],
      aftercare: "Rinse aligners with cool water and brush teeth after meals before reinserting trays.",
      faq: [
        { q: "How long does treatment take?", a: "Typical treatment timelines range from 6 to 18 months depending on complexity." }
      ]
    },
    {
      slug: "emergency-dental",
      name: "Same-Day Emergency Appointments",
      summary: "Reserved emergency slots daily for prompt relief from dental pain, chipped teeth, or lost fillings.",
      fromPrice: 150,
      time: "30–45 mins",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
      alt: "Friendly medical staff in consultation room ready for urgent care",
      whoItsFor: "Patients experiencing severe toothache, acute oral swelling, cracked teeth, or trauma.",
      steps: [
        "Rapid diagnostic triage and targeted low-radiation digital radiograph",
        "Immediate pain relief intervention and emergency stabilisation",
        "Clear outline of required definitive subsequent care with no pressure"
      ],
      aftercare: "Follow prescribed analgesic guidelines and avoid chewing directly on the affected tooth.",
      faq: [
        { q: "Do you keep same-day slots open?", a: "Yes. We reserve dedicated slots every weekday for emergency triage." }
      ]
    },
    {
      slug: "childrens-dentistry",
      name: "Gentle Children’s Dentistry",
      summary: "Relaxed introduction to oral hygiene for infants, toddlers, and young teens.",
      fromPrice: 120,
      time: "30 mins",
      image: "https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1000&q=80",
      alt: "Comfortable and calming modern medical clinic room with warm timber finishes",
      whoItsFor: "Children aged 1 to 17. Eligible families can access the Medicare Child Dental Benefits Schedule (CDBS).",
      steps: [
        "'Ride in the dental chair' and friendly instrument introduction",
        "Gentle tooth counting, plaque check, and jaw growth check",
        "Fissure sealant evaluation and gentle remineralising gel",
        "Complimentary kids' oral hygiene starter pack"
      ],
      aftercare: "Encourage 2 minutes of brushing twice daily with fluoridated toothpaste.",
      faq: [
        { q: "Do you bulk bill the CDBS?", a: "Yes, we bulk-bill eligible children up to the Medicare CDBS cap with zero gap." }
      ]
    }
  ],
  faqs: [
    {
      q: "Are you accepting new patients at the Carlton practice?",
      a: "Yes, we warmly welcome new individuals and families living or working in Carlton, Parkville, and Melbourne CBD."
    },
    {
      q: "How do health fund rebates work with HICAPS?",
      a: "We process your private health insurance card through our digital terminal during checkout. You simply settle any remaining gap."
    },
    {
      q: "What should I do if I have dental anxiety?",
      a: "Please let us know. We offer longer appointment times, ceiling-mounted screens, and a stop-signal at any time."
    },
    {
      q: "What are your payment options?",
      a: "We accept Visa, Mastercard, EFTPOS, cash, Medicare CDBS, and interest-free payment plans."
    },
    {
      q: "How often should I attend for a routine examination?",
      a: "For most patients, a routine examination and hygiene review every six months supports early detection."
    }
  ]
};