"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import { Sparkles, Star, Users } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={IMAGES.hero}
        alt="Professional car wash service"
        fill
        className="object-cover scale-105"
        priority
        sizes="100vw"
      />

      {/* Multi-layer Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/30 via-transparent to-primary-dark/20" />

      {/* Animated shimmer overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.4) 50%, transparent 100%)",
            animation: "shimmer-move 8s ease-in-out infinite",
          }}
        />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Water droplets */}
        <div className="absolute top-[20%] left-[10%] h-3 w-3 rounded-full bg-primary-light/20 animate-float-slow" />
        <div className="absolute top-[30%] right-[15%] h-2 w-2 rounded-full bg-primary-light/15 animate-float" />
        <div className="absolute top-[60%] left-[20%] h-4 w-4 rounded-full bg-primary-light/10 animate-float-reverse" />
        <div className="absolute top-[40%] right-[8%] h-2.5 w-2.5 rounded-full bg-white/10 animate-float-slow" />
        <div className="absolute bottom-[30%] left-[5%] h-3.5 w-3.5 rounded-full bg-primary-light/10 animate-float" />
        <div className="absolute top-[15%] right-[30%] h-2 w-2 rounded-full bg-white/8 animate-float-reverse" />

        {/* Subtle circles */}
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full border border-primary-light/5 animate-float-slow" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full border border-white/5 animate-float-reverse" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        {/* Glassmorphism Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm font-medium text-primary-light">
            <Sparkles className="h-4 w-4" />
            Professional Doorstep Service
          </span>
        </motion.div>

        {/* Headline with gradient text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-[family-name:var(--font-poppins)]"
        >
          Doorstep Car Wash
          <br />
          <span className="gradient-text">at Your Convenience</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl"
        >
          Professional car cleaning services delivered right to your doorstep.
          We bring our own water and electricity — you just sit back and relax.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#booking"
            className="w-full rounded-full bg-primary-light px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-light/25 transition-all hover:bg-primary hover:shadow-xl hover:shadow-primary/30 hover:scale-105 animate-glow-pulse sm:w-auto"
          >
            Book a Wash
          </a>
          <a
            href="#pricing"
            className="w-full rounded-full border-2 border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10 hover:scale-105 sm:w-auto"
          >
            View Packages
          </a>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mx-auto mt-20 flex max-w-2xl flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          <div className="flex items-center gap-2 glass rounded-full px-5 py-2.5">
            <Users className="h-4 w-4 text-primary-light" />
            <span className="text-sm font-semibold text-white">500+</span>
            <span className="text-xs text-white/50">Happy Customers</span>
          </div>
          <div className="flex items-center gap-2 glass rounded-full px-5 py-2.5">
            <Sparkles className="h-4 w-4 text-primary-light" />
            <span className="text-sm font-semibold text-white">1000+</span>
            <span className="text-xs text-white/50">Cars Washed</span>
          </div>
          <div className="flex items-center gap-2 glass rounded-full px-5 py-2.5">
            <Star className="h-4 w-4 fill-gold text-gold" />
            <span className="text-sm font-semibold text-white">4.9</span>
            <span className="text-xs text-white/50">Star Rating</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
