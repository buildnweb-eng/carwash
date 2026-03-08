"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="booking" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">
            Get Started
          </span>
          <h2 className="mt-3 text-3xl font-bold text-dark sm:text-4xl font-[family-name:var(--font-poppins)]">
            Book Your Wash
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-dark/60">
            Fill in the details below and we&apos;ll take care of the rest.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-12 max-w-2xl"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-100 bg-light p-6 shadow-sm sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-dark">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition-all focus:border-primary-light focus:ring-2 focus:ring-primary-light/20"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-dark">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  placeholder="Enter phone number"
                  pattern="[0-9]{10}"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition-all focus:border-primary-light focus:ring-2 focus:ring-primary-light/20"
                />
              </div>

              {/* Vehicle Type */}
              <div>
                <label htmlFor="vehicle" className="mb-1.5 block text-sm font-medium text-dark">
                  Vehicle Type
                </label>
                <select
                  id="vehicle"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition-all focus:border-primary-light focus:ring-2 focus:ring-primary-light/20"
                >
                  <option value="">Select vehicle type</option>
                  <option value="5-seater">5 Seater</option>
                  <option value="7-seater">7 Seater</option>
                </select>
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-dark">
                  Address
                </label>
                <textarea
                  id="address"
                  required
                  rows={3}
                  placeholder="Enter your full address"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition-all focus:border-primary-light focus:ring-2 focus:ring-primary-light/20 resize-none"
                />
              </div>

              {/* Package */}
              <div>
                <label htmlFor="package" className="mb-1.5 block text-sm font-medium text-dark">
                  Package
                </label>
                <select
                  id="package"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition-all focus:border-primary-light focus:ring-2 focus:ring-primary-light/20"
                >
                  <option value="">Select package</option>
                  <option value="one-time-5">One Time - 5 Seater (₹599)</option>
                  <option value="one-time-7">One Time - 7 Seater (₹699)</option>
                  <option value="package-5">3 Washes - 5 Seater (₹1,499)</option>
                  <option value="package-7">3 Washes - 7 Seater (₹1,799)</option>
                </select>
              </div>

              {/* Date & Time */}
              <div>
                <label htmlFor="datetime" className="mb-1.5 block text-sm font-medium text-dark">
                  Preferred Date & Time
                </label>
                <input
                  type="datetime-local"
                  id="datetime"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition-all focus:border-primary-light focus:ring-2 focus:ring-primary-light/20"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-primary-light py-4 text-base font-semibold text-white shadow-lg shadow-primary-light/25 transition-all hover:bg-primary hover:shadow-xl hover:shadow-primary/30"
            >
              <CalendarDays className="h-5 w-5" />
              Book My Wash
            </button>

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl bg-green-50 p-4 text-center text-sm font-medium text-green-700"
              >
                Thank you! Your booking request has been received. We&apos;ll contact you shortly.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
