import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BookingConfirmedTracker from "./BookingConfirmedTracker";

// Landing page the booking tool redirects to after a call is booked. Not for search.
export const metadata: Metadata = {
  title: "Strategy call booked | StitchByte",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <BookingConfirmedTracker />
      <main className="px-6 pt-40 pb-24">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mb-4">Your strategy call is booked.</h1>
          <p className="text-lg text-gray-600 mb-8">
            You will get a confirmation from the booking tool. If you want to share details before we speak, message us on WhatsApp.
          </p>
          <Link href="/" className="inline-flex px-7 py-3 bg-black text-white text-sm font-medium rounded-full hover:bg-neutral-800 transition-colors">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
