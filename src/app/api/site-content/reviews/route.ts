// StitchByte Site Content Reviews API Endpoint
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import SiteContentSettings from "@/models/SiteContentSettings";
import { defaultSpotlightReels } from "@/lib/reels-data";
import { publicReviews, DEFAULT_REVIEWS } from "@/lib/reviews";

export async function GET() {
  try {
    await connectDB();

    const settings = await SiteContentSettings.findOne({ key: "homepage" }).lean();
    // One rule set for every page: permission, figures need a case study, name capitalisation (src/lib/reviews.ts).
    const dbReviews = publicReviews(settings?.reviewCards);
    const reviewCards = dbReviews.length > 0 ? dbReviews : DEFAULT_REVIEWS;

    const dbVideoUrls: string[] = Array.isArray(settings?.spotlightVideoUrls) && settings.spotlightVideoUrls.length > 0
      ? settings.spotlightVideoUrls.filter((u: any) => typeof u === "string" && u.trim().length > 0 && !u.includes("instagram.com"))
      : [];

    const dbSingleVideo = typeof settings?.spotlightVideoUrl === "string" && !settings.spotlightVideoUrl.includes("instagram.com")
      ? settings.spotlightVideoUrl.trim()
      : "";

    const rawReels = Array.isArray(settings?.spotlightReels) && settings.spotlightReels.length > 0
      ? settings.spotlightReels
      : defaultSpotlightReels;

    const spotlightReels = rawReels.map((reel: any, idx: number) => {
      let resolvedVideo = "";
      if (typeof reel.videoUrl === "string" && reel.videoUrl.trim().length > 0 && !reel.videoUrl.includes("instagram.com")) {
        resolvedVideo = reel.videoUrl.trim();
      } else if (dbVideoUrls[idx]) {
        resolvedVideo = dbVideoUrls[idx];
      } else if (dbSingleVideo) {
        resolvedVideo = dbSingleVideo;
      } else if (dbVideoUrls[0]) {
        resolvedVideo = dbVideoUrls[0];
      } else {
        resolvedVideo = defaultSpotlightReels[idx % defaultSpotlightReels.length]?.videoUrl || defaultSpotlightReels[0]?.videoUrl || "";
      }

      return {
        ...reel,
        videoUrl: resolvedVideo,
      };
    });

    return NextResponse.json({
      success: true,
      reviewCards,
      reviewImages: settings?.reviewImages || [],
      instagramReelUrl: settings?.instagramReelUrl || "https://www.instagram.com/reel/DZW7Qa8RDfc/?igsh=Zno2OWN2Y3E5OHBj",
      spotlightVideoUrl: dbSingleVideo || (dbVideoUrls[0] || ""),
      mediaType: "uploaded",
      spotlightVideoUrls: dbVideoUrls.length > 0 ? dbVideoUrls : spotlightReels.map((r: any) => r.videoUrl),
      spotlightReels,
    });
  } catch (error) {
    console.error("Error fetching site content review images:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch review images" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();

    if (!body.instagramReelUrl || typeof body.instagramReelUrl !== "string") {
      return NextResponse.json(
        { success: false, error: "instagramReelUrl is required as a string" },
        { status: 400 }
      );
    }

    const reelUrl = body.instagramReelUrl.trim();

    const updateFields: any = {
      instagramReelUrl: reelUrl,
      mediaType: "instagram",
      updatedAt: new Date()
    };

    const updateResult = await SiteContentSettings.updateOne(
      { key: "homepage" },
      {
        $set: updateFields,
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Featured Reel URL updated successfully via open API push",
      instagramReelUrl: reelUrl,
      result: updateResult
    });
  } catch (error: any) {
    console.error("Error pushing featured reel url:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update featured reel url" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  return POST(request);
}
