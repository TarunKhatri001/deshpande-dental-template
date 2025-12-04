import websiteData from "@/data/websiteData.json";
import AboutClinic from "@/components/aboutus/AboutClinic";
import AboutDoctors from "@/components/aboutus/AboutDoctors";
import Gallery from "@/components/aboutus/Gallery";
import HeroSlider from "@/components/aboutus/HeroSlider";
import JourneySection from "@/components/aboutus/Journey";

export default function AboutUsPage() {
  return (
    <>
      <HeroSlider slides={websiteData.heroSlider} />
      <AboutClinic data={websiteData.clinicInfo} />
      <AboutDoctors doctors={websiteData.doctors} />
      <JourneySection milestones={websiteData.journey} />
      <Gallery items={websiteData.aboutGallery} />
    </>
  );
}
