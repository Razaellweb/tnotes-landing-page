"use client";
import React, { useEffect, useState } from "react";

const reviewers = [
  { name: "Alex Kim", role: "Student" },
  { name: "Jamie Lee", role: "Productivity Enthusiast" },
  { name: "Morgan Patel", role: "Freelancer" },
  { name: "Taylor Smith", role: "Graduate Student" },
  { name: "Jordan Chen", role: "Writer" },
];

export default function SocialProof() {
  const [avatars, setAvatars] = useState<string[]>([]);

  useEffect(() => {
    async function fetchAvatars() {
      const res = await fetch("https://randomuser.me/api/?results=5&inc=picture");
      const data = await res.json();
      setAvatars(data.results.map((u: any) => u.picture.thumbnail));
    }
    fetchAvatars();
  }, []);

  return (
    <section className="py-10 px-4 bg-[#f1f5f9] dark:bg-[#1e293b] transition-colors duration-500" aria-label="Social Proof">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <div className="flex -space-x-3 mb-3">
          {avatars.length > 0
            ? avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Tnotes user avatar ${i + 1}`}
                  className="w-10 h-10 rounded-full border-2 border-white dark:border-[#1e293b] shadow-sm bg-white"
                  loading="lazy"
                />
              ))
            : Array(5)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gray-200 dark:bg-[#334155] animate-pulse border-2 border-white dark:border-[#1e293b]"
                  />
                ))}
        </div>
        <p className="text-[#1e3a8a] dark:text-[#f1f5f9] font-semibold text-base sm:text-lg text-center">
          Trusted by students, professionals, and note-takers worldwide
        </p>
      </div>
    </section>
  );
}
