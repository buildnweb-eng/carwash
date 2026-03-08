"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { PRICING, INCLUDED_SERVICES } from "@/lib/constants";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28" style={{ background: "linear-gradient(-45deg, #0F172A, #1E3A8A, #1E40AF, #0F172A)", backgroundSize: "400% 400%", animation: "gradient-shift 15s ease infinite" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">
            Transparent Pricing
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl font-[family-name:var(--font-poppins)]">
            Choose Your Plan
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Simple, affordable pricing with no hidden charges. Every wash includes everything listed below.
          </p>
        </motion.div>

        {/* One Time Services */}
        <div className="mt-16">
          <h3 className="mb-8 text-center text-xl font-semibold text-white/80 font-[family-name:var(--font-poppins)]">
            One Time Services
          </h3>
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {PRICING.oneTime.map((plan, index) => (
              <motion.div
                key={plan.vehicle}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md transition-all hover:border-primary-light/40 hover:bg-white/15 hover:shadow-lg hover:shadow-primary-light/10"
              >
                <p className="text-sm font-medium text-primary-light">{plan.vehicle}</p>
                <div className="mt-3 flex items-baseline">
                  <span className="text-4xl font-bold text-white font-[family-name:var(--font-poppins)]">₹{plan.price}</span>
                  <span className="ml-2 text-sm text-white/50">/wash</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {INCLUDED_SERVICES.map((service) => (
                    <li key={service} className="flex items-center gap-3 text-sm text-white/70">
                      <Check className="h-4 w-4 shrink-0 text-green-400" />
                      {service}
                    </li>
                  ))}
                </ul>
                <a
                  href="#booking"
                  className="mt-8 block w-full rounded-full border border-primary-light/30 py-3 text-center text-sm font-semibold text-primary-light transition-all hover:bg-primary-light hover:text-white hover:shadow-lg hover:shadow-primary-light/20"
                >
                  Book Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Packages */}
        <div className="mt-20">
          <h3 className="mb-8 text-center text-xl font-semibold text-white/80 font-[family-name:var(--font-poppins)]">
            Value Packages
          </h3>
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {PRICING.packages.map((plan, index) => (
              <motion.div
                key={plan.vehicle}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative overflow-hidden rounded-2xl border border-primary-light/30 bg-white/10 p-8 backdrop-blur-md shadow-lg shadow-primary-light/5 hover:border-primary-light/50 hover:bg-white/15 transition-all"
              >
                {/* Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-gradient-to-r from-gold to-yellow-300 px-3 py-1 text-xs font-bold text-dark shadow-lg shadow-gold/20">
                  <Star className="h-3 w-3" />
                  {plan.badge}
                </div>

                <p className="text-sm font-medium text-primary-light">{plan.vehicle}</p>
                <div className="mt-3 flex items-baseline">
                  <span className="text-4xl font-bold text-white font-[family-name:var(--font-poppins)]">₹{plan.price}</span>
                  <span className="ml-2 text-sm text-white/50">/ {plan.washes} washes</span>
                </div>
                <p className="mt-1 text-xs text-white/40">{plan.validity} Validity</p>
                <ul className="mt-6 space-y-3">
                  {INCLUDED_SERVICES.map((service) => (
                    <li key={service} className="flex items-center gap-3 text-sm text-white/70">
                      <Check className="h-4 w-4 shrink-0 text-green-400" />
                      {service}
                    </li>
                  ))}
                </ul>
                <a
                  href="#booking"
                  className="mt-8 block w-full rounded-full bg-primary-light py-3 text-center text-sm font-semibold text-white shadow-lg shadow-primary-light/25 transition-all hover:bg-primary hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]"
                >
                  Get Package
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
