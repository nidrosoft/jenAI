'use client';

import Link from 'next/link';
import { HiArrowLeft, HiHome } from 'react-icons/hi2';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gradient glow-primary">404</h1>
        </div>

        {/* Message */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Page Not Found</h2>
        <p className="text-xl text-gray-400 mb-12">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="group px-8 py-4 bg-primary hover:bg-primary-dark text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/50 flex items-center gap-2"
          >
            <HiHome size={20} />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-8 py-4 border-2 border-primary/30 hover:border-primary text-white font-semibold rounded-lg transition-all duration-300 hover:bg-primary/10 flex items-center gap-2"
          >
            <HiArrowLeft size={20} />
            Go Back
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      </div>
    </div>
  );
}
