"use client";
import React from "react";
import { Pencil, Search, FolderOpen } from "lucide-react";

const steps = [
  {
    icon: <Pencil className="w-6 h-6 text-[#1e3a8a] dark:text-[#f1f5f9]" aria-hidden="true" />,
    title: "Create",
    description: "Start a new note instantly with a single tap.",
  },
  {
    icon: <FolderOpen className="w-6 h-6 text-[#1e3a8a] dark:text-[#f1f5f9]" aria-hidden="true" />,
    title: "Organize",
    description: "Group notes by folders or tags for easy access.",
  },
  {
    icon: <Search className="w-6 h-6 text-[#1e3a8a] dark:text-[#f1f5f9]" aria-hidden="true" />,
    title: "Find",
    description: "Search and filter to find any note in seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 px-4 bg-white dark:bg-[#0f172a] transition-colors duration-500" aria-label="How It Works">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f172a] dark:text-white mb-10 text-center" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
          How It Works
        </h2>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center bg-[#f1f5f9] dark:bg-[#1e293b] rounded-xl p-6 shadow-sm w-full sm:w-1/3 hover:shadow-lg transition-shadow duration-200"
              tabIndex={0}
              aria-label={step.title}
            >
              <div className="mb-3">{step.icon}</div>
              <h3 className="text-lg font-semibold text-[#1e3a8a] dark:text-[#f1f5f9] mb-1">{step.title}</h3>
              <p className="text-[#334155] dark:text-[#e0e7ef] text-base">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
