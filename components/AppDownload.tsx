"use client";
import React from "react";
import { Download } from "lucide-react";

export default function AppDownload() {
  return (
    <section className="py-14 px-4 bg-white dark:bg-[#0f172a] transition-colors duration-500" aria-label="App Download">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] dark:text-white mb-4" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
          Get Tnotes on any device
        </h2>
        <p className="text-[#334155] dark:text-[#e0e7ef] mb-6 max-w-xl">
          Available for web and mobile. Seamlessly sync your notes across devices. Integrates with Google Drive and Dropbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-[#1e3a8a] text-[#1e3a8a] dark:text-[#f1f5f9] dark:border-[#f1f5f9] font-semibold text-base shadow-sm hover:bg-[#1e3a8a] hover:text-white dark:hover:bg-[#f1f5f9] dark:hover:text-[#1e3a8a] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:ring-offset-2"
            aria-label="Download for iOS"
          >
            <Download className="w-5 h-5 mr-2" /> iOS (Coming Soon)
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-[#1e3a8a] text-[#1e3a8a] dark:text-[#f1f5f9] dark:border-[#f1f5f9] font-semibold text-base shadow-sm hover:bg-[#1e3a8a] hover:text-white dark:hover:bg-[#f1f5f9] dark:hover:text-[#1e3a8a] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:ring-offset-2"
            aria-label="Download for Android"
          >
            <Download className="w-5 h-5 mr-2" /> Android (Coming Soon)
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-[#1e3a8a] text-[#1e3a8a] dark:text-[#f1f5f9] dark:border-[#f1f5f9] font-semibold text-base shadow-sm hover:bg-[#1e3a8a] hover:text-white dark:hover:bg-[#f1f5f9] dark:hover:text-[#1e3a8a] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:ring-offset-2"
            aria-label="Use on Web"
          >
            <Download className="w-5 h-5 mr-2" /> Web App
          </a>
        </div>
      </div>
    </section>
  );
}
