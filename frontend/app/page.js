'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Leaf, MessageCircle, Mic, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';
import BreathingExercise from '../components/BreathingExercise';

export default function Home() {
  const [showBreathing, setShowBreathing] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/chat');
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-calm-green selection:text-white">
      {showBreathing && (
        <BreathingExercise onComplete={() => setShowBreathing(false)} />
      )}

      {!showBreathing && (
        <div className="flex flex-col min-h-screen">
          {/* Navbar */}
          <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-50">
            <div className="flex items-center gap-2">
              <div className="bg-calm-green/10 p-2 rounded-xl">
                <Leaf size={24} className="text-calm-green" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">MindWell AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">Features</Link>
              <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">About</Link>
              <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">Blog</Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/auth/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="px-5 py-2.5 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-calm-green transition-all shadow-lg hover:shadow-xl"
              >
                Get Started
              </Link>
            </div>
          </nav>

          {/* Hero Section - Split Layout */}
          <div className="flex-1 flex flex-col lg:flex-row items-center max-w-7xl mx-auto px-6 mt-8 lg:mt-0 gap-12 lg:gap-24">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-center lg:text-left pt-10 lg:pt-0"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-calm-green text-xs font-bold uppercase tracking-wider mb-6 border border-green-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                v2.0 Now Live
              </div>
              <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                Your mind deserves a <span className="text-calm-green font-serif italic">safe space</span>.
              </h1>
              <p className="text-xl text-gray-500 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                MindWell is your personal AI companion for mental wellness. Talk freely, track your mood, and find peace with guided meditations—anytime, anywhere.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12">
                <Link
                  href="/auth/signup"
                  className="group px-8 py-4 rounded-full bg-calm-green text-white text-lg font-medium hover:bg-green-700 transition-all shadow-xl hover:shadow-2xl flex items-center gap-2"
                >
                  Start Your Free Journey
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/auth/login"
                  className="px-8 py-4 rounded-full bg-white border border-gray-200 text-gray-700 text-lg font-medium hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
                >
                  Log In
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-calm-green" />
                  <span>Private & Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-calm-green" />
                  <span>24/7 Availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-calm-green" />
                  <span>CBT-Based Support</span>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 relative w-full max-w-lg lg:max-w-none"
            >
              <div className="relative aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/hero-human.png"
                  alt="Peaceful mind"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 lg:bottom-12 lg:-left-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs hidden sm:block"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-calm-green">
                    <Mic size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Realistic Voice Mode</p>
                    <p className="text-xs text-gray-500">Just like talking to a friend.</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-calm-green w-2/3 rounded-full" />
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Features Section */}
          <div className="bg-gray-50 py-24 mt-24">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-semibold text-gray-900 mb-4">Everything you need to find balance</h2>
                <p className="text-gray-500">Powerful tools designed to help you understand your emotions and build resilience.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <MessageCircle size={24} />,
                    title: "Empathetic AI Chat",
                    desc: "Vent freely to an AI that listens without judgment and offers CBT-based support.",
                    color: "blue"
                  },
                  {
                    icon: <Mic size={24} />,
                    title: "Realistic Voice Mode",
                    desc: "Have natural, spoken conversations with an AI that sounds just like a friend.",
                    color: "purple"
                  },
                  {
                    icon: <BarChart3 size={24} />,
                    title: "Mood Tracking",
                    desc: "Visualize your emotional journey with beautiful charts and daily insights.",
                    color: "green"
                  }
                ].map((feature, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                    <div className={`w-14 h-14 bg-${feature.color}-50 rounded-2xl flex items-center justify-center mb-6 text-${feature.color}-600 group-hover:scale-110 transition-transform`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-500 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
