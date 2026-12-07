"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Star, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { publicReviews, reviewDate, type ReviewCard } from "@/lib/reviews";

export default function ReviewsPage() {
  const [reviewCards, setReviewCards] = useState<ReviewCard[]>([]);
  const isSingleReview = reviewCards.length === 1;

  useEffect(() => {
    const fetchReviewCards = async () => {
      try {
        const response = await fetch("/api/site-content/reviews");
        const data = await response.json();

        if (response.ok && data.success && Array.isArray(data.reviewCards)) {
          // Same rules as the homepage: permission, figures need a case study, name capitalisation
          const incomingCards = publicReviews(data.reviewCards);

          setReviewCards(incomingCards);
        }
      } catch (error) {
        console.error("Error fetching review cards:", error);
      }
    };

    fetchReviewCards();
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="relative z-10">
        <Navbar />

        <section className="relative min-h-[50vh] bg-white text-gray-900 flex flex-col items-center justify-center px-5 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-8 border border-gray-200">
              <Sparkles className="w-4 h-4" />
              Client Reviews
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-950 text-center leading-[1.1] mb-6">
              All Client
              <br />
              Reviews
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-500 font-normal max-w-2xl mx-auto leading-relaxed mb-10 text-center">
              What clients say about working with StitchByte. Any result quoted in a review links to the case study behind it.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
          {reviewCards.length > 0 ? (
            <div className={isSingleReview ? "max-w-2xl mx-auto" : "columns-1 md:columns-2 xl:columns-3 gap-8 [column-fill:_balance]"}>
              {reviewCards.map((review, index) => (
                <div
                  key={`${review.name}-${index}`}
                  className={`${isSingleReview ? "" : "mb-5 sm:mb-8 break-inside-avoid"} group relative overflow-hidden bg-white border border-gray-200/90 rounded-3xl px-5 sm:px-7 py-5 sm:py-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className={`w-4 h-4 ${starIndex < review.rating ? "fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-3 mt-6 text-gray-700">
                    <div className="w-7 h-7 rounded-full border border-gray-400/60 flex items-center justify-center overflow-hidden text-gray-500">
                      {review.avatarUrl ? (
                        <img src={review.avatarUrl} alt={review.name} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xl sm:text-2xl leading-none font-semibold tracking-tight">{review.name}</p>
                      {review.role && <p className="mt-1 text-sm text-gray-500">{review.role}</p>}
                    </div>
                  </div>

                  <h3 className="mt-5 sm:mt-6 text-2xl sm:text-3xl text-gray-900 leading-tight" style={{ fontFamily: "Georgia, serif" }}>
                    {review.reviewTitle || "Great experience"}
                  </h3>

                  <p className="mt-4 sm:mt-5 text-gray-700 text-base sm:text-lg leading-relaxed whitespace-pre-line">
                    {review.reviewText}
                  </p>

                  {(review.serviceType || reviewDate(review) || review.projectSize) && (
                    <p className="mt-4 text-sm text-gray-500">
                      {[review.serviceType, reviewDate(review), review.projectSize].filter(Boolean).join(" • ")}
                    </p>
                  )}
                  {review.caseStudyUrl && (
                    <Link href={review.caseStudyUrl} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 underline underline-offset-4">
                      Read the case study
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto text-center bg-white border border-gray-200 rounded-3xl p-8">
              <p className="text-gray-500">Reviews are being added. In the meantime, see the work we have delivered.</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Work With Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
