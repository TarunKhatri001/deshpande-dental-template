import Head from "next/head";
import websiteData from "@/data/websiteData.json";
import AboutClinic from "@/components/aboutus/AboutClinic";
import AboutDoctors from "@/components/aboutus/AboutDoctors";
import Gallery from "@/components/aboutus/Gallery";
import HeroSlider from "@/components/aboutus/HeroSlider";
import JourneySection from "@/components/aboutus/Journey";
import MediaGallery from "@/components/MediaGallery";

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
      <Head>
        {/* SEO Title: Puts the most important keyword ("Dentist in Solapur") first */}
        <title>
          Dentist in Solapur | Deshpande Dental Care - Implants & Root Canals
        </title>

        {/* SEO Description: Summary for search results. Includes Doctors, Location, and Services */}
        <meta
          name="description"
          content="Top-rated dental clinic in Solapur (Civil Chowk & Hotgi Road). Dr. Varun Deshpande & Dr. Rucha Deshpande specialize in Dental Implants, Root Canals, and Smile Design."
        />

        {/* SEO Keywords: Mix of General terms, Specialized terms, and Local Neighborhoods */}
        <meta
          name="keywords"
          content="Dentist in Solapur, Dental Clinic Solapur, Dr. Varun Deshpande, Dr. Rucha Deshpande, Root Canal Treatment Solapur, Dental Implants Solapur, Best Dentist Civil Chowk, Prosthodontist Solapur, Endodontist, Maxillofacial Prosthesis, Smile Design, Dentist near me, Hotgi Road Dental Clinic"
        />
      </Head>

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
