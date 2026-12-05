import { clinicData } from '../app/data';

export default function SchemaJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "LocalBusiness"],
        "name": clinicData.name,
        "telephone": clinicData.phone,
        "email": clinicData.email,
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": clinicData.address.street,
          "addressLocality": clinicData.address.suburb,
          "addressRegion": clinicData.address.state,
          "postalCode": clinicData.address.postcode,
          "addressCountry": clinicData.address.country
        }
      }
    ]
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}