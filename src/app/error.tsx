"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to console or error tracking service
    console.error("App error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-white px-4 py-16 sm:px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
      <div className="mx-auto max-w-max">
        <main className="sm:flex">
          <p className="text-4xl font-extrabold text-violet-600 sm:text-5xl">Notice</p>
          <div className="sm:ml-6">
            <div className="sm:border-l sm:border-slate-200 sm:pl-6">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Content is momentarily refreshing
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Please reload or explore our latest playbooks and insights.
              </p>
            </div>
            <div className="mt-8 flex space-x-3 sm:border-l sm:border-transparent sm:pl-6">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex items-center rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-violet-700"
              >
                Reload Page
              </button>
              <Link
                href="/blog"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Go to Blog
              </Link>
              <Link
                href="/pt/blog"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Ver em Português
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
