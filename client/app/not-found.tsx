'use client';

import Link from 'next/link';
import { Search, Home, Map, BookOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 illustration */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-blue-600 to-purple-600">
            404
          </h1>
          <div className="flex justify-center mt-4">
            <Search className="w-24 h-24 text-gray-400" />
          </div>
        </div>
        
        {/* Error message */}
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Looks like this bloom hasn&apos;t sprouted yet! The page you&apos;re looking for doesn&apos;t exist.
        </p>
        
        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Link
            href="/"
            className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200"
          >
            <Home className="w-8 h-8 text-green-600" />
            <span className="font-medium text-gray-800">Home</span>
            <span className="text-sm text-gray-500">Start here</span>
          </Link>
          
          <Link
            href="/explore"
            className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200"
          >
            <Map className="w-8 h-8 text-blue-600" />
            <span className="font-medium text-gray-800">Explore</span>
            <span className="text-sm text-gray-500">View the globe</span>
          </Link>
          
          <Link
            href="/stories"
            className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200"
          >
            <BookOpen className="w-8 h-8 text-purple-600" />
            <span className="font-medium text-gray-800">Stories</span>
            <span className="text-sm text-gray-500">Learn more</span>
          </Link>
        </div>
        
        {/* Back button */}
        <button
          onClick={() => window.history.back()}
          className="text-green-600 hover:text-green-700 font-medium underline"
        >
          ← Go back to previous page
        </button>
      </div>
    </div>
  );
}
