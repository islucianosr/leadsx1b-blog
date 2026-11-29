"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global root error caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Leadsx1B Insights</title>
      </head>
      <body className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Leadsx1B Insights
          </h1>
          <p className="text-sm text-slate-600">
            A temporary display error occurred. Please reload to view the latest content.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700 transition"
            >
              Reload Page
            </button>
            <Link
              href="/blog"
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
