"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-tr from-[#1e3a8a]/10 via-[#f1f5f9] to-white dark:from-[#1e3a8a]/30 dark:via-[#0f172a] dark:to-[#1e293b] transition-colors duration-500" aria-label="Call to Action">
      <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] dark:text-white mb-4" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
          Ready to get started?
        </h2>
        <p className="text-[#334155] dark:text-[#e0e7ef] mb-8 max-w-lg">
          Join thousands of users simplifying their note-taking with Tnotes. Sign up now and experience clarity.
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
      </div>
    </section>
  );
}
