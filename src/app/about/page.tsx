"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SplitAbout from '@/components/sections/about/SplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "Projects",
          id: "/projects",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Port Conveyors"
    />
  </div>

  <div id="feature" data-section="feature">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Engineering Philosophy"
      description="Quality is the cornerstone of every component we build."
      features={[
        {
          title: "Safety First",
          description: "Every design prioritizes human safety and operational integrity.",
          imageSrc: "http://img.b2bpic.net/free-photo/calculator-blueprints-near-helmet-laptop_23-2147785564.jpg",
          imageAlt: "Calculator and blueprints near helmet and laptop",
        },
        {
          title: "Sustainability",
          description: "Optimized power consumption to reduce your carbon footprint.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-international-worker-s-day-with-engineer-tools_23-2150269667.jpg",
          imageAlt: "Top view international worker's day with engineer tools",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Global Standards"
      description="We adhere to rigorous international manufacturing standards."
      bulletPoints={[
        {
          title: "ISO Certified",
          description: "Verified excellence in production.",
        },
        {
          title: "Quality Assured",
          description: "Tested for extreme conditions.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/oil-truck-scrapyard-pile-waste_1172-359.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Port Conveyors Limited"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "/contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
