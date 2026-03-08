"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Leaf,
  IndianRupee,
  Droplets,
  ShieldCheck,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap = {
  MapPin,
  Users,
  Leaf,
  IndianRupee,
  Droplets,
  ShieldCheck,
} as const;

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-light py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">
            Our Promise
          </span>
          <h2 className="mt-3 text-3xl font-bold text-dark sm:text-4xl font-[family-name:var(--font-poppins)]">
            Why Choose Mowa?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-dark/60">
            We&apos;re committed to making car care effortless, affordable, and eco-friendly.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-primary-light/20 hover:shadow-lg sm:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light/10 transition-colors group-hover:bg-primary-light/20">
                  <Icon className="h-7 w-7 text-primary-light" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-dark font-[family-name:var(--font-poppins)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dark/60">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
