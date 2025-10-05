'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to error reporting service
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Error icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 rounded-full p-6">
            <AlertTriangle className="w-16 h-16 text-red-600" />
          </div>
        </div>
        
        {/* Error message */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Oops! Something went wrong
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          We encountered an unexpected error while loading this page.
          Don&apos;t worry, we&apos;re on it!
        </p>
        
        {/* Error details (development only) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="bg-gray-100 rounded-lg p-4 mb-8 text-left">
            <p className="text-sm font-mono text-gray-700 break-all">
              {error.message || 'Unknown error occurred'}
            </p>
            {error.digest && (
              <p className="text-xs text-gray-500 mt-2">
                Error ID: {error.digest}
              </p>
            )}
          </div>
        )}
        
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <RefreshCw className="w-5 h-5" />
            Try Again
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors font-medium border-2 border-green-600"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
        </div>
        
        {/* Help text */}
        <p className="text-sm text-gray-500 mt-8">
          If this problem persists, please contact our support team.
        </p>
      </div>
    </div>
  );
}
