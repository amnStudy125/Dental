import './globals.css';
import DemoBanner from '../components/DemoBanner';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SchemaJsonLd from '../components/SchemaJsonLd';

export const metadata = {
  title: "Brightside Dental Carlton | Gentle Dental Care & Family Dentistry",
  description: "Experienced, gentle dentists on Lygon Street, Carlton VIC. Modern check-ups, teeth whitening, clear aligners and same-day dental emergency care. Book online.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <SchemaJsonLd />
      </head>
      <body className="font-sans antialiased bg-[#FAF8F5] text-gray-900 flex flex-col min-h-screen">
        <DemoBanner />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}