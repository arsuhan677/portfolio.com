"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const faqsData = [
  {
    question: "What makes SoftZeniq different from other software agencies?",
    answer:
      "SoftZeniq partners with a wide range of industries, including SaaS, e-commerce, healthcare, fintech, and B2B services. Our senior-led approach ensures we engineer scalable, conversion-focused products—not fragile templates.",
  },
  {
    question: "Which industries and product types do you specialize in?",
    answer:
      "We build custom Next.js web applications, multi-tenant SaaS platforms, iOS and Android mobile apps, internal CRM/ERP systems, and high-converting digital storefronts.",
  },
  {
    question: "How soon can we expect to launch or see measurable results?",
    answer:
      "Focused marketing sites and MVPs typically ship in 2–6 weeks. Larger custom software platforms are delivered in transparent weekly sprints with staging previews from week one.",
  },
  {
    question: "Do we retain 100% ownership of the source code and IP?",
    answer:
      "Yes. Upon completion and milestone sign-off, you receive full ownership of the codebase, Git repository, design systems, and cloud infrastructure with zero vendor lock-in.",
  },
  {
    question: "Do you offer customized development and growth retainers?",
    answer:
      "Yes. You can engage us for a fixed-scope launch sprint or an ongoing monthly engineering and SEO growth retainer tailored to your roadmap.",
  },
  {
    question: "What core technologies and services does SoftZeniq offer?",
    answer:
      "Our full-stack capabilities span UI/UX design, Next.js & React web engineering, mobile apps, Node.js/Supabase APIs, technical SEO, and performance paid acquisition.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative w-full py-14 sm:py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Centered Heading ("Frequently asked / questions") */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
          className="text-center text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#111536]"
        >
          <span className="block">Frequently asked</span>
          <span className="block">questions</span>
        </motion.h2>

        {/* Centered Single-Column Accordion List */}
        <div className="mt-9 sm:mt-11 max-w-[780px] mx-auto w-full flex flex-col gap-2.5 sm:gap-3 text-left">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-xl sm:rounded-2xl border transition-colors duration-150 ${
                  isOpen
                    ? "bg-[#eaeeff] border-[#dce3ff]"
                    : "bg-[#f0f3ff] hover:bg-[#e8edff] border-[#e6ebff]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <h3
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    className="text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[#111536]"
                  >
                    {faq.question}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="shrink-0 text-[#111536]"
                  >
                    {isOpen ? (
                      <Minus className="size-4" strokeWidth={2} />
                    ) : (
                      <Plus className="size-4" strokeWidth={2} />
                    )}
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 pt-0.5 text-[12.5px] sm:text-[13.5px] text-[#3f4663] leading-[1.6]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
