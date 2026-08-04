import websiteData from "@/data/websiteData.json";
import { business } from "@/config";
import AboutClinic from "@/components/aboutus/AboutClinic";
import AboutDoctors from "@/components/aboutus/AboutDoctors";
import Gallery from "@/components/aboutus/Gallery";
import HeroSlider from "@/components/aboutus/HeroSlider";
import JourneySection from "@/components/aboutus/Journey";
import MediaGallery from "@/components/MediaGallery";

export const metadata = {
  title: `Dentist in Solapur | ${business.identity.name} - Implants & Root Canals`,
  description:
    "Top-rated dental clinic in Solapur (Civil Chowk & Hotgi Road). Dr. Varun Deshpande & Dr. Rucha Deshpande specialize in Dental Implants, Root Canals, and Smile Design.",
  keywords:
    "Dentist in Solapur, Dental Clinic Solapur, Dr. Varun Deshpande, Dr. Rucha Deshpande, Root Canal Treatment Solapur, Dental Implants Solapur, Best Dentist Civil Chowk, Prosthodontist Solapur, Endodontist, Maxillofacial Prosthesis, Smile Design, Dentist near me, Hotgi Road Dental Clinic",
  metadataBase: new URL(business.seo.siteUrl),
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: `Dentist in Solapur | ${business.identity.name} - Implants & Root Canals`,
    description:
      "Top-rated dental clinic in Solapur (Civil Chowk & Hotgi Road). Dr. Varun Deshpande & Dr. Rucha Deshpande specialize in Dental Implants, Root Canals, and Smile Design.",
    siteName: business.seo.siteName,
    locale: business.identity.locale,
    type: "website",
  },
};

export default function AboutUsPage() {
  // --- PREPARE DATA ---
  const galleryItems = (websiteData.gallery || []).map((item, index) => ({
    ...item,
    id: index,
  }));

  // --- FILTER LOGIC ---
  const filteredItems = galleryItems.filter(
    (item) => item.category === "clinics"
  );

  return (
    <>
      <HeroSlider data={websiteData.aboutHeroSlider} />
      <AboutClinic data={websiteData.clinicInfo} />
      <AboutDoctors doctors={websiteData.doctors} />
      <JourneySection milestones={websiteData.journey} />

      {filteredItems && filteredItems.length > 0 && (
        <MediaGallery items={filteredItems} />
      )}
    </>
  );
}
