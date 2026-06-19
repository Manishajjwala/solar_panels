import React from 'react';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import ProjectSlider from '../components/ProjectSlider';
import KusumSection from '../components/KusumSection';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import LeadForm from '../components/LeadForm';
import Faqs from '../components/Faqs';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      {/* Hero Banner Section */}
      <Hero />

      {/* Why Choose ReNew Value Cards */}
      <WhyChooseUs />

      {/* Touch-Slider Featured Projects */}
      <ProjectSlider />

      {/* Government Schemes & Benefits Grid */}
      <KusumSection />

      {/* Counter Statistics Section */}
      <Stats />

      {/* Social Proof Reviews */}
      <Testimonials />

      {/* Lead capture terminal */}
      <LeadForm />

      {/* FAQ Accordions */}
      <Faqs />

      {/* Final Call to Action */}
      <CTA />
    </>
  );
}
