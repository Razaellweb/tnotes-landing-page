"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Is Tnotes free?",
    answer: "Yes, Tnotes is completely free to use. There are no hidden charges.",
  },
  {
    question: "Can I use Tnotes on my phone?",
    answer: "Absolutely. Tnotes is available on web and will soon be available on iOS and Android.",
  },
  {
    question: "How do I organize my notes?",
    answer: "You can use folders and tags to organize your notes for easy access.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes. Your notes are securely stored and only accessible by you.",
  },
  {
    question: "Can I import/export notes?",
    answer: "Integration with Google Drive and Dropbox allows easy import/export (coming soon).",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 px-4 bg-[#f1f5f9] dark:bg-[#1e293b] transition-colors duration-500" aria-label="Frequently Asked Questions">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] dark:text-white mb-8 text-center" style={{ fontFamily: 'Work Sans, Graphik, sans-serif' }}>
          Frequently Asked Questions
        </h2>
        <ul className="space-y-4">
          {faqs.map((faq, i) => (
            <li key={i} className="bg-white dark:bg-[#0f172a] rounded-lg shadow-sm border border-[#e0e7ef] dark:border-[#1e293b]">
              <button
                className="w-full flex justify-between items-center px-5 py-4 text-left focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                aria-expanded={open === i}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-medium text-[#1e3a8a] dark:text-[#f1f5f9] text-base">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 ml-2 transition-transform duration-200 ${open === i ? "rotate-180" : "rotate-0"}`} aria-hidden="true" />
              </button>
              <div
                id={`faq-panel-${i}`}
                className={`px-5 pb-4 text-[#334155] dark:text-[#e0e7ef] text-sm transition-all duration-200 ${open === i ? "block" : "hidden"}`}
                aria-hidden={open !== i}
              >
                {faq.answer}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
