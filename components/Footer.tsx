"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 px-4 bg-white dark:bg-[#0f172a] border-t border-[#e0e7ef] dark:border-[#1e293b] text-center text-[#64748b] dark:text-[#e0e7ef] text-sm transition-colors duration-500" aria-label="Footer">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <span className="font-semibold text-[#1e3a8a] dark:text-[#f1f5f9]">Tnotes</span>
        <span>&copy; {new Date().getFullYear()} Tnotes. All rights reserved.</span>
        <nav className="flex gap-4">
          <a href="#faq" className="hover:underline focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">FAQ</a>
          <a href="#" className="hover:underline focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">Privacy</a>
          <a href="#" className="hover:underline focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">Terms</a>
        </nav>
      </div>
    </footer>
  );
}
