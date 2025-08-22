"use client";
import React, { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Alex Kim",
    quote: "Tnotes is the only app that keeps my notes organized and accessible everywhere.",
    role: "Student"
  },
  {
    name: "Jamie Lee",
    quote: "The search is lightning fast. I never lose track of my ideas!",
    role: "Productivity Enthusiast"
  },
  {
    name: "Morgan Patel",
    quote: "Minimalist, beautiful, and just works. Perfect for my workflow.",
    role: "Freelancer"
  }
];

export default function Testimonials() {
  const [avatars, setAvatars] = useState<string[]>([]);

  useEffect(() => {
    async function fetchAvatars() {
      const res = await fetch("https://randomuser.me/api/?results=3&inc=picture");
      const data = await res.json();
      setAvatars(data.results.map((u: any) => u.picture.medium));
    }
    fetchAvatars();
  }, []);

  return (
    <section className="py-16 px-4 bg-[#f1f5f9] dark:bg-[#1e293b] transition-colors duration-500" aria-label="Testimonials">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f172a] dark:text-white mb-10 text-center" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
          What users are saying
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex flex-col items-center bg-white dark:bg-[#0f172a] rounded-xl p-6 shadow-md border border-[#e0e7ef] dark:border-[#1e293b]"
            >
              {avatars[i] ? (
                <img
                  src={avatars[i]}
                  alt={t.name + " avatar"}
                  className="w-14 h-14 rounded-full mb-4 border-2 border-[#1e3a8a] dark:border-[#f1f5f9]"
                  loading="lazy"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gray-200 dark:bg-[#334155] mb-4 animate-pulse" />
              )}
              <blockquote className="text-[#334155] dark:text-[#f1f5f9] text-base italic mb-2 text-center">“{t.quote}”</blockquote>
              <figcaption className="text-sm text-[#1e3a8a] dark:text-[#f1f5f9] font-semibold text-center">
                {t.name}
                <span className="block text-xs text-[#64748b] dark:text-[#e0e7ef] font-normal">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
