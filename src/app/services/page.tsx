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
      title="Bulk Material Handling"
      description="Handling everything from iron ore to agricultural goods."
      features={[
        {
          title: "Port Systems",
          description: "Heavy-duty solutions for maritime cargo.",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-engineer-team-worker-unifrom-are-walking-through-industrial-machinery-manufacturing-facilitieswarehouse-factory-background_609648-706.jpg",
          imageAlt: "Factory engineer team worker in a unifrom",
        },
        {
          title: "Mining Logistics",
          description: "Durable hardware for rugged mining environments.",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-employee-working-industrial-drilling-machine-production-line_342744-100.jpg",
          imageAlt: "Factory employee working on industrial drilling machine",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Predictive Analytics"
      description="Use real-time data to monitor system health."
      bulletPoints={[
        {
          title: "Sensors",
          description: "Real-time monitoring of belt tension and motor health.",
        },
        {
          title: "Alerts",
          description: "Immediate notifications on maintenance needs.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/investor-visiting-industry-40-solar-panels-plant-talking-with-engineers_482257-120497.jpg"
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
