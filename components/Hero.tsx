"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center px-4 pt-24 pb-20 sm:pt-32 sm:pb-28 md:pt-40 md:pb-32 bg-gradient-to-br from-[#f1f5f9] via-white to-[#e0e7ef] dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#1e293b] transition-colors duration-500"
      aria-label="Hero Section"
    >
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="w-72 h-72 bg-gradient-to-tr from-[#1e3a8a]/30 via-transparent to-transparent rounded-full blur-3xl opacity-40 absolute -top-20 -left-20" aria-hidden="true" />
        <div className="w-44 h-44 bg-gradient-to-br from-[#1e3a8a]/20 via-transparent to-transparent rounded-full blur-2xl opacity-30 absolute top-32 right-0" aria-hidden="true" />
      </div>
      <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#0f172a] dark:text-white mb-6 drop-shadow-sm" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
        The smart way<br className="hidden sm:inline" /> to take notes
      </h1>
      <p className="max-w-xl mx-auto text-lg md:text-xl text-[#334155] dark:text-[#f1f5f9] mb-8 font-medium">
        Tnotes is a minimalist notes app for everyone. Create, edit, and search your notes instantly—no clutter, just clarity.
      </p>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="group px-7 py-3 border-2 border-[#1e3a8a] text-[#1e3a8a] dark:text-[#f1f5f9] dark:border-[#f1f5f9] rounded-full font-semibold text-lg shadow-md hover:bg-[#1e3a8a] hover:text-white dark:hover:bg-[#f1f5f9] dark:hover:text-[#1e3a8a] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:ring-offset-2"
        aria-label="Get Started with Tnotes"
      >
        <a href="#signup" className="flex items-center gap-2">
          Get Started
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
        </a>
      </Button>
      <div className="mt-12 flex justify-center">
        <img
          src="/images/tnotes-hero-mockup.png"
          alt="Tnotes app interface preview"
          className="w-full max-w-md rounded-2xl shadow-xl border border-[#e0e7ef] dark:border-[#1e293b] bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md"
          style={{ minHeight: 220 }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
