"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, ArrowLeft, ArrowRight } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/prebuilt", label: "Ready-made software" },
  { href: "/meta-ads", label: "Meta Ads and Social Media" },
  { href: "/automation", label: "Automation" },
  { href: "/work", label: "Case studies" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="text-center max-w-lg">
        {/* Decorative 404 number */}
        <div className="mb-6" aria-hidden="true">
          <p className="text-[150px] sm:text-[200px] font-bold leading-none text-black/10">404</p>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-black mb-4">Page not found</h1>
        <p className="text-black/60 mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/free-website-audit"
            className="w-full sm:w-auto px-6 py-3 bg-black text-white rounded-xl font-medium hover:bg-black/80 transition-all flex items-center justify-center gap-2"
          >
            Get Started
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 bg-white border-2 border-black text-black rounded-xl font-medium hover:bg-black/5 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Go Home
          </Link>
          <button
            type="button"
            onClick={() => router.back()}
            className="w-full sm:w-auto px-6 py-3 text-black/70 rounded-xl font-medium hover:text-black transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go Back
          </button>
        </div>

        <nav aria-label="Helpful links" className="mt-12 pt-8 border-t border-black/10">
          <p className="text-sm text-black/50 mb-4">Or try one of these pages:</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-black hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
