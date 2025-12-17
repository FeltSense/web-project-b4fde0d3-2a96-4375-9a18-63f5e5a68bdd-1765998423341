'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Zap, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-950 overflow-hidden pt-32 pb-24">
      {/* Animated gradient orbs - premium ambient lighting */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl opacity-60" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl opacity-40" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-slate-800/30 rounded-full blur-3xl opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-orange-600/30 mb-8 mx-auto block"
        >
          <Zap className="w-4 h-4 text-orange-600" />
          <span className="text-sm text-white/80 font-medium">Join 10,000+ athletes transforming their fitness</span>
          <ArrowRight className="w-4 h-4 text-orange-600/60" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-[1.1] max-w-5xl mx-auto"
        >
          Track Every Rep.
          <span className="block text-orange-600">Crush Every Goal.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Real-time workout tracking, AI-powered form analysis, and personalized recovery plans. 
          Transform your fitness journey with precision and purpose.
        </motion.p>

        {/* Dual CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <Link
            href="#contact"
            className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#pricing"
            className="px-8 py-4 border-2 border-orange-600/40 text-white hover:border-orange-600 hover:bg-orange-600/10 font-semibold rounded-xl transition-all duration-300"
          >
            View Pricing
          </Link>
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-20 py-12 border-t border-b border-slate-800/50"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-1">
              <TrendingUp className="w-6 h-6 text-lime-400" />
              98%
            </div>
            <div className="text-sm text-slate-500 font-medium">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">2.3M</div>
            <div className="text-sm text-slate-500 font-medium">Workouts Tracked</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">47min</div>
            <div className="text-sm text-slate-500 font-medium">Avg Recovery Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">4.9★</div>
            <div className="text-sm text-slate-500 font-medium">App Rating</div>
          </div>
        </motion.div>

        {/* Hero image with glow effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow background */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-600/30 via-lime-400/20 to-orange-600/30 rounded-2xl blur-2xl opacity-60" />

          {/* Image container */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800/50 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&h=900&fit=crop&q=80"
              alt="FitPulse - Real-time workout tracking and AI form analysis"
              width={1200}
              height={700}
              className="w-full h-auto object-cover"
              priority
            />

            {/* Overlay gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500 text-sm font-medium mb-4">Trusted by elite athletes and fitness professionals</p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="px-3 py-1 bg-white/5 rounded-full text-white/70 text-xs border border-slate-800/50">
              ✓ No credit card required
            </span>
            <span className="px-3 py-1 bg-white/5 rounded-full text-white/70 text-xs border border-slate-800/50">
              ✓ 7-day free access
            </span>
            <span className="px-3 py-1 bg-white/5 rounded-full text-white/70 text-xs border border-slate-800/50">
              ✓ Cancel anytime
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}