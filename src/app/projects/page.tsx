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
      title="Featured Projects"
      description="A showcase of our recent high-impact industrial installations."
      features={[
        {
          title: "Pacific Terminal Upgrade",
          description: "Complete modernization of high-throughput cargo belts.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-engineer-working-field-engineers-day-celebration_23-2151615108.jpg",
          imageAlt: "Portrait of male engineer working",
        },
        {
          title: "Apex Mine Expansion",
          description: "Custom conveyor architecture for deep-vein mining.",
          imageSrc: "http://img.b2bpic.net/free-photo/elderly-man-working-with-laser-cutting-machine-factory_7502-4459.jpg",
          imageAlt: "Elderly man working with laser cutting machine",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Approach"
      description="Success is found in the smallest technical detail."
      bulletPoints={[
        {
          title: "On-site Analysis",
          description: "Tailored solutions built for specific terrain.",
        },
        {
          title: "Commissioning",
          description: "Zero-failure startup protocols.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/industry-4-0-photovoltaics-plant-manager-industrial-platform-overseeing-work-done-by-engineers_482257-135654.jpg"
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
