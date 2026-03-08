"use client";

import { motion } from "framer-motion";
import { MousePointerClick, CalendarDays, Sparkles } from "lucide-react";
import { STEPS } from "@/lib/constants";

const icons = [MousePointerClick, CalendarDays, Sparkles];

export default function HowItWorks() {
  return (
    <section className="bg-light py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl font-bold text-dark sm:text-4xl font-[family-name:var(--font-poppins)]">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-dark/60">
            Getting your car cleaned has never been easier. Just three simple steps.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative text-center"
              >
                {/* Connector Line */}
                {index < STEPS.length - 1 && (
                  <div className="absolute top-12 left-[60%] hidden h-0.5 w-[80%] bg-gradient-to-r from-primary-light/30 to-transparent md:block" />
                )}

                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-primary-light/10">
                  <Icon className="h-10 w-10 text-primary-light" />
                </div>
                <div className="mt-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-dark font-[family-name:var(--font-poppins)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-dark/60">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
