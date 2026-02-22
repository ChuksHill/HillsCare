"use client";

import React from "react";
import Aos from "@/components/Aos";
import LandingHeader from "@/components/Header";
import LandingHero from "@/components/Hero";
import LandingFeatures from "@/components/Features";
import About from "@/components/About";
import LandingFooter from "@/components/Footer";
import AuthModal from "@/components/AuthModal";

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = React.useState(false);

  const shellStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  };

  const mainStyle: React.CSSProperties = {
    flex: "1 0 auto",
  };

  return (
    <Aos>
      <div style={shellStyle}>
        <LandingHeader onSignInClick={() => setIsAuthOpen(true)} />
        <main style={mainStyle}>
          <LandingHero />
          <LandingFeatures />
          <About />
        </main>
        <LandingFooter />
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
        />
      </div>
    </Aos>
  );
}
