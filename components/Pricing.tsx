'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const features = [
  'Unlimited access to all equipment',
  'Personalized workout plans',
  'Real-time performance tracking',
  'Nutrition guidance & meal plans',
  'Monthly progress assessments',
  'Priority member support',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Join FitPulse Today
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Get early access to the next generation of fitness tracking. Limited pre-order pricing available now.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md transition-all duration-300"
        >
          <div className="relative mb-8">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-orange-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
                Most Popular
              </span>
            </div>
            <div className="flex items-baseline gap-2 pt-4">
              <span className="text-5xl font-bold text-slate-900">$29</span>
              <span className="text-slate-500 font-medium">one-time</span>
            </div>
            <p className="text-slate-600 mt-2 text-sm">Early access pre-order price</p>
          </div>
          
          <ul className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Pre-Order Now - $29
          </button>

          <p className="text-center text-slate-500 text-sm mt-6">
            Get lifetime access. Price increases at launch. No recurring charges.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
