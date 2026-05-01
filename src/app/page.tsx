"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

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

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "radial-gradient",
      }}
      title="Engineering Flow. Powering Global Trade."
      description="Port Conveyors Limited delivers world-class conveyor solutions engineered for efficiency, durability, and precision in demanding industrial environments."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/front-view-happy-man-with-helmet-crossed-arms_23-2148269266.jpg",
          alt: "female industrial engineer headshot",
        },
        {
          src: "http://img.b2bpic.net/free-photo/delivery-man-with-package_23-2148889997.jpg",
          alt: "logistics consultant portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-modern-man-portrait_23-2148514877.jpg",
          alt: "client manager portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-construction-worker-safety-helmet-glasses_176474-86010.jpg",
          alt: "industrial safety officer portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-old-architect-with-safety-equipment_23-2148269395.jpg",
          alt: "Medium shot old architect with safety equipment",
        },
      ]}
      buttons={[
        {
          text: "Request a Quote",
          href: "/contact",
        },
        {
          text: "View Solutions",
          href: "/services",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "24/7 Operations",
        },
        {
          type: "text",
          text: "Global Logistics",
        },
        {
          type: "text",
          text: "Custom Fabrication",
        },
        {
          type: "text",
          text: "Safety Standard Certified",
        },
        {
          type: "text",
          text: "Precision Engineered",
        },
      ]}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Global Ports Authority",
        "Apex Mining Group",
        "LogiTech Solutions",
        "Marine Handling Co",
        "Pacific Rail & Port",
        "Bulk Industry Services",
        "Northern Logistics",
      ]}
      title="Trusted by Industry Leaders"
      description="Partnering with the world's most demanding industrial operations."
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Built for Performance. Designed for Longevity."
      description="Port Conveyors Limited provides high-precision industrial solutions that maximize ROI and minimize downtime."
      bulletPoints={[
        {
          title: "Precision Engineering",
          description: "Cutting-edge design for heavy-duty industrial handling.",
        },
        {
          title: "Proven Reliability",
          description: "Engineered for 24/7 operation in harsh port conditions.",
        },
        {
          title: "End-to-End Solutions",
          description: "From design and fabrication to final commissioning.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/dumbbell_1203-6627.jpg"
      mediaAnimation="slide-up"
      imageAlt="industrial conveyor port machinery"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "System Design",
          description: "Bespoke engineering for maximum efficiency.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-circuit-board-repair_23-2148419138.jpg",
          imageAlt: "engineering blueprint conveyor design",
        },
        {
          title: "Installation",
          description: "Professional on-site commissioning and startup.",
          imageSrc: "http://img.b2bpic.net/free-photo/industrial-worker-supervising-automated-machines-while-walking-through-woodworking-factory_637285-12015.jpg",
          imageAlt: "conveyor installation team onsite",
        },
        {
          title: "Maintenance",
          description: "Predictive maintenance and system optimization.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-s-hand-with-bicycle-parts-workshop_23-2147892661.jpg",
          imageAlt: "industrial machinery predictive maintenance",
        },
      ]}
      title="Industrial Conveyor Services"
      description="Specialized solutions for bulk material handling across diverse sectors."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "John Doe",
          handle: "@jdoe",
          testimonial: "Port Conveyors transformed our cargo handling efficiency by over 40%.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-solar-panel-engineering-team-shares-data-insights-factory_482257-131759.jpg",
        },
        {
          id: "t2",
          name: "Sarah Miller",
          handle: "@smiller",
          testimonial: "Outstanding reliability and engineering support during the installation phase.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-builder-hardhat_1398-1726.jpg",
        },
        {
          id: "t3",
          name: "Marcus Chen",
          handle: "@mchen",
          testimonial: "The best solution for our bulk mining operation requirements.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-mechanic-workshop_329181-11863.jpg",
        },
        {
          id: "t4",
          name: "Elena Rossi",
          handle: "@erossi",
          testimonial: "Professional team with world-class engineering standards.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-helmet-warehouse_23-2148886831.jpg",
        },
        {
          id: "t5",
          name: "David Smith",
          handle: "@dsmith",
          testimonial: "Operational uptime improved significantly after the upgrade.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-mechanic-repair-garage_107420-95937.jpg",
        },
      ]}
      showRating={true}
      title="Client Success Stories"
      description="Hear how we've powered industrial efficiency across the globe."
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
