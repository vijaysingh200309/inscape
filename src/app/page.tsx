"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import InteractiveSection from "@/components/sections/InteractiveSection";
import GuidedIntake from "@/components/sections/GuidedIntake";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import SafetySection from "@/components/sections/SafetySection";
import BreathingWidget from "@/components/animations/BreathingWidget";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import InsightsSection from "@/components/sections/InsightsSection";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [selectedFeeling, setSelectedFeeling] = useState<string>("");

  return (
    <main>
      <Navbar />
      <HeroSection />
      <InteractiveSection onFeelingSelect={setSelectedFeeling} />
      <GuidedIntake preselectedFeeling={selectedFeeling} />
      <BreathingWidget />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
      <SafetySection />
      <TestimonialsSection />
      <InsightsSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
