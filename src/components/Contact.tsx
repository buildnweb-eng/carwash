"use client";

import { motion } from "framer-motion";
import { Phone, Globe, Instagram, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/constants";

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-dark py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">
              Get In Touch
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl font-[family-name:var(--font-poppins)]">
              Contact Us
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
              Have questions or want to book instantly? Reach out to us through any of these channels.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-3">
            <motion.a
              href={`tel:+91${BRAND.phone}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-primary-light/30 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-light/10">
                <Phone className="h-6 w-6 text-primary-light" />
              </div>
              <p className="mt-4 text-sm font-medium text-white/50">Call Us</p>
              <p className="mt-1 text-base font-semibold text-white">
                {BRAND.phone}
              </p>
            </motion.a>

            <motion.a
              href={`https://${BRAND.website}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-primary-light/30 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-light/10">
                <Globe className="h-6 w-6 text-primary-light" />
              </div>
              <p className="mt-4 text-sm font-medium text-white/50">Website</p>
              <p className="mt-1 text-base font-semibold text-white">
                {BRAND.website}
              </p>
            </motion.a>

            <motion.a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-primary-light/30 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-light/10">
                <Instagram className="h-6 w-6 text-primary-light" />
              </div>
              <p className="mt-4 text-sm font-medium text-white/50">Instagram</p>
              <p className="mt-1 text-base font-semibold text-white">
                {BRAND.instagram}
              </p>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg shadow-green-500/30 transition-all hover:scale-110 hover:shadow-xl hover:shadow-green-500/40"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </a>
    </>
  );
}
