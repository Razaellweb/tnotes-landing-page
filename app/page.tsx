// pages/landing.tsx
import React from "react";
import Head from "next/head";
import Hero from "../components/Hero";
import Features from "../components/Features";
import SocialProof from "../components/SocialProof";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import AppDownload from "../components/AppDownload";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <>
      <Head>
        <title>Tnotes – The smart way to a notes app called tnotes</title>
        <meta name="description" content="A notes app called Tnotes. Simple, fast, and powerful note creation, editing, and search for everyone." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Tnotes – The smart way to a notes app called tnotes" />
        <meta property="og:description" content="A notes app called Tnotes. Simple, fast, and powerful note creation, editing, and search for everyone." />
        <meta property="og:type" content="website" />
      </Head>
      <main className="bg-gradient-to-b from-[#f1f5f9] to-white dark:from-[#0f172a] dark:to-[#1e293b] min-h-screen w-full transition-colors duration-500">
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <Testimonials />
        <AppDownload />
        <FAQ />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}
