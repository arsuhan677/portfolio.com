"use client";

import { submitInquiry } from "@/app/actions/leads";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Mail, MapPin, MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FlutedGlassOverlay } from "../shared/FlutedGlassOverlay";

export default function Contact() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialService);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsFallback, setNeedsFallback] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setNeedsFallback(false);

    const res = await submitInquiry({
      name,
      email,
      projectType: subject.trim() || "General Inquiry",
      budget: "",
      message,
    });

    setSubmitting(false);

    if (res.success) {
      setSent(true);
    } else {
      setErrorMsg(res.error || "Failed to submit inquiry.");
      setNeedsFallback(Boolean(res.needsMigration));
    }
  }

  const whatsappBriefUrl = `https://wa.me/8801791091160?text=${encodeURIComponent(
    `Hi SoftZeniq, I'm ${name || "a prospective client"} (${email || "no email"}). Subject: ${subject || "Project Inquiry"}. ${message}`
  )}`;

  const fieldClasses =
    "w-full rounded-xl bg-[#eaf0ff]/85 border border-transparent px-4 py-3.5 text-[13.5px] text-[#111536] placeholder:text-[#6f7794] focus:outline-none focus:border-[#3b46ff]/50 focus:bg-[#eef3ff] transition-colors duration-150";

  return (
    <div className="w-full bg-background">
      {/* ======================================================== */}
      {/* 1. Atmospheric Hero Band ("Talk to Real Humans") */}
      {/* ======================================================== */}
      <section className="relative w-full overflow-hidden pt-36 sm:pt-42 lg:pt-46 pb-36 sm:pb-44 lg:pb-48">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, #0b1038 0%, #10164a 18%, #1c2473 36%, #2e36a6 52%, #5250e6 68%, #8d8afd 84%, #d4d1ff 94%, var(--background) 100%)",
          }}
        />

        {/* Lower Left & Right Lavender-White Uplift Behind Floating Form Card */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 8% 85%, rgba(236, 234, 255, 0.85) 0%, rgba(172, 168, 255, 0.36) 48%, transparent 78%), radial-gradient(ellipse 64% 58% at 92% 80%, rgba(224, 220, 255, 0.72) 0%, transparent 74%)",
          }}
        />

        {/* Cobalt Side Illumination */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 52% 48% at 92% 44%, rgba(56, 60, 240, 0.58) 0%, transparent 72%), radial-gradient(ellipse 48% 45% at 6% 46%, rgba(58, 56, 220, 0.44) 0%, transparent 70%)",
          }}
        />

        {/* Dark Obsidian Corner Framing Behind Navbar Pill */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 48% at 0% 0%, rgba(4, 6, 22, 0.78) 0%, transparent 72%), radial-gradient(ellipse 55% 48% at 100% 0%, rgba(4, 6, 22, 0.78) 0%, transparent 72%)",
          }}
        />

        {/* Subtle Architectural Fluted Frosted-Glass Texture */}
        <FlutedGlassOverlay variant="hero" />

        <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="font-semibold text-white tracking-[-0.045em] text-[38px] min-[390px]:text-[42px] sm:text-[60px] md:text-[70px] lg:text-[78px] leading-[1.01] sm:leading-[0.98]"
          >
            <span className="block">Talk to</span>
            <span className="block mt-0.5 font-serif italic font-normal tracking-[-0.025em] text-[1.08em]">
              Real Humans
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="mt-4 sm:mt-5 text-[13px] sm:text-[14.5px] text-white/90 max-w-[300px] sm:max-w-lg mx-auto leading-[1.55] font-normal"
          >
            No bots, no scripts—just real experts ready to help you grow.
          </motion.p>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. Floating Centered Contact Form + Minimal Info Strip */}
      {/* ======================================================== */}
      <section className="relative z-20 -mt-24 sm:-mt-32 pb-16 sm:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="max-w-[920px] mx-auto">
            {/* Elevated White Form Card Overlapping Hero Bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
              className="rounded-[24px] sm:rounded-[28px] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_24px_65px_-22px_rgba(24,32,96,0.12)] border border-[#eef1fb]"
            >
              {sent ? (
                <div className="py-12 sm:py-16 text-center">
                  <div className="mx-auto size-14 rounded-full bg-[#eef2ff] text-[#3b46ff] grid place-items-center">
                    <Check className="size-6" strokeWidth={2.2} />
                  </div>
                  <h2
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    className="mt-5 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111536]"
                  >
                    Message received!
                  </h2>
                  <p className="mt-2.5 text-[#454b66] max-w-md mx-auto text-sm leading-relaxed">
                    Thank you, {name}. We&apos;ll review your notes and reply
                    within 24 hours. For urgent requests, feel free to message us
                    on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setSubject(initialService);
                      setMessage("");
                    }}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white px-6 py-3 text-sm font-medium shadow-[0_10px_24px_-6px_rgba(59,70,255,0.45)] transition-colors cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5 sm:space-y-6">
                  {/* Full Name* */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12px] font-medium text-[#111536] mb-2"
                    >
                      Full Name*
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={fieldClasses}
                      placeholder="Jane Doe"
                    />
                  </div>

                  {/* Email address* */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] font-medium text-[#111536] mb-2"
                    >
                      Email address*
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={150}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={fieldClasses}
                      placeholder="you@company.com"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[12px] font-medium text-[#111536] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      maxLength={100}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={fieldClasses}
                      placeholder="Enter your subject"
                    />
                  </div>

                  {/* Notes* */}
                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-[12px] font-medium text-[#111536] mb-2"
                    >
                      Notes*
                    </label>
                    <textarea
                      id="contact-notes"
                      name="message"
                      required
                      minLength={10}
                      maxLength={1500}
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`${fieldClasses} min-h-[155px] resize-y`}
                      placeholder="Enter here"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50/80 p-3.5 text-sm text-red-700">
                      <p>{errorMsg}</p>
                      {needsFallback && (
                        <a
                          href={whatsappBriefUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 font-medium underline underline-offset-4"
                        >
                          <MessageCircle className="size-4" />
                          Send this note on WhatsApp instead
                        </a>
                      )}
                    </div>
                  )}

                  {/* Full-Width Cobalt Submit Button ("Send Now ↗") */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full h-[52px] sm:h-[54px] rounded-xl bg-[#3b46ff] hover:bg-[#2f3aeb] disabled:opacity-60 text-white text-[14px] font-medium shadow-[0_14px_30px_-8px_rgba(59,70,255,0.45)] flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-[0.99] cursor-pointer"
                  >
                    <span>{submitting ? "Sending..." : "Send Now"}</span>
                    <span className="size-7 rounded-full bg-white text-[#111536] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2.2}
                      />
                    </span>
                  </button>
                </form>
              )}
            </motion.div>

            {/* Bottom Minimal Office & Email Row */}
            <div className="mt-10 sm:mt-12 px-2 sm:px-6 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-[520px] text-left">
              <div>
                <MapPin className="size-4.5 text-[#3b46ff] mb-2.5" strokeWidth={1.75} />
                <div className="text-[11px] font-medium text-[#5c6380]">
                  Office
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#111536] leading-snug">
                  Dhaka, Bangladesh
                  <br />
                  Remote Worldwide
                </p>
              </div>

              <div>
                <Mail className="size-4.5 text-[#3b46ff] mb-2.5" strokeWidth={1.75} />
                <div className="text-[11px] font-medium text-[#5c6380]">
                  Email
                </div>
                <a
                  href="mailto:softzeniq@gmail.com"
                  className="mt-1 inline-block text-[13px] font-medium text-[#111536] hover:text-[#3b46ff] transition-colors"
                >
                  softzeniq@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
