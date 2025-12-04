import React from "react";
import websiteData from "@/data/websiteData.json";

import Hero from "../components/home/Hero";
import HeroSlider from "../components/home/HeroSlider";
import ServicesSlider from "../components/home/ServicesSlider";
import DoctorsSection from "../components/home/DoctorsSection";
import AdvancedMachinesSlider from "../components/home/AdvancedMachinesSlider";
import TestimonialSlider from "../components/home/TestimonialSlider";
import BlogSection from "../components/home/BlogSection";
import Branches from "../components/home/Branches";
import Cases from "@/components/home/Cases";

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={websiteData.heroSlider} />
      <Hero data={websiteData.hero} />
      <ServicesSlider services={websiteData.services} />
      <DoctorsSection doctors={websiteData.doctors} />
      <AdvancedMachinesSlider machines={websiteData.machines} />
      <Branches branches={websiteData.branches} />
      <Cases cases={websiteData.cases} />
      <BlogSection blogs={websiteData.blogs} />
      <TestimonialSlider testimonials={websiteData.testimonials} />
    </>
  );
}
