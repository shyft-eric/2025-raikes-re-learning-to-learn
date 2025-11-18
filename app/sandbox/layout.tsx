/**
 * Sandbox Shared Layout
 *
 * Provides consistent navigation and styling for all sandbox examples.
 * Demonstrates Next.js layout composition pattern.
 */

import Link from 'next/link';

export default function SandboxLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation Header */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Home Link */}
            <Link
              href="/sandbox"
              className="text-white hover:text-blue-400 transition-colors flex items-center space-x-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span className="font-semibold">Sandbox Home</span>
            </Link>

            {/* Example Links */}
            <div className="flex items-center space-x-6">
              {[1, 2, 3, 4, 5].map((num) => (
                <Link
                  key={num}
                  href={`/sandbox/example-${num}`}
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm font-mono"
                >
                  Ex {num}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
}
