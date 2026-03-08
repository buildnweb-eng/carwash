"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND, IMAGES } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={IMAGES.hero}
        alt="Professional car wash service"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/60 to-dark/80" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="mb-4 inline-block rounded-full border border-primary-light/30 bg-primary-light/10 px-4 py-1.5 text-sm font-medium text-primary-light backdrop-blur-sm">
            Professional Doorstep Service
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-[family-name:var(--font-poppins)]"
        >
          {BRAND.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl"
        >
          Professional car cleaning services delivered right to your doorstep.
          We bring our own water and electricity — you just sit back and relax.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#booking"
            className="w-full rounded-full bg-primary-light px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-light/25 transition-all hover:bg-primary hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
          >
            Book a Wash
          </a>
          <a
            href="#pricing"
            className="w-full rounded-full border-2 border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10 sm:w-auto"
          >
            View Packages
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-white/50"
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Eco-Friendly Products
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary-light" />
            We Bring Water & Electricity
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            Starting at ₹599
          </span>
        </motion.div>
      </div>
    </section>
  );
}
