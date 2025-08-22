"use client";
import React from "react";
import { FileEdit, Search, Folder } from "lucide-react";

const features = [
  {
    icon: <FileEdit className="w-7 h-7 text-[#1e3a8a] dark:text-[#f1f5f9]" aria-hidden="true" />,
    title: "Effortless Note Creation",
    description: "Quickly jot down ideas, lists, and reminders with a distraction-free editor.",
  },
  {
    icon: <Search className="w-7 h-7 text-[#1e3a8a] dark:text-[#f1f5f9]" aria-hidden="true" />,
    title: "Lightning-fast Search",
    description: "Find any note instantly with smart, real-time search and filters.",
  },
  {
    icon: <Folder className="w-7 h-7 text-[#1e3a8a] dark:text-[#f1f5f9]" aria-hidden="true" />,
    title: "Organize with Folders & Tags",
    description: "Keep notes tidy using folders and tags—perfect for study, work, or life.",
  },
];

export default function Features() {
  return (
    <section className="py-16 px-4 sm:py-20 md:py-24 bg-white dark:bg-[#0f172a] transition-colors duration-500" aria-label="Features">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f172a] dark:text-white mb-8 text-center" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
          Features that keep you focused
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-[#f1f5f9] dark:bg-[#1e293b] rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-200 group focus-within:ring-2 focus-within:ring-[#1e3a8a]"
              tabIndex={0}
              aria-label={f.title}
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold text-[#1e3a8a] dark:text-[#f1f5f9] mb-2 text-center">{f.title}</h3>
              <p className="text-[#334155] dark:text-[#e0e7ef] text-center text-base">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
