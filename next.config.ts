import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization — enabled for automatic WebP/AVIF serving
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  // 301 redirects — fix Google Search Console 404 errors
  async redirects() {
    return [
      // ── Canonical host: www → apex (301). Only matches the www host and the target is
      // the apex host, so it cannot loop. Requires the proxy to forward the original Host header.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.stitchbyte.in" }],
        destination: "https://stitchbyte.in/:path*",
        permanent: true,
      },

      // ── /marketing was a graphics gallery, now at /ui-ux/gallery. The marketing service lives at /meta-ads.
      // Exact match only: /marketing/<case-study> pages are unchanged.
      {
        source: "/marketing",
        destination: "/meta-ads",
        permanent: true,
      },

      // ── Old numeric blog IDs → /blog ──────────────────────────────────────
      // Covers: /blog/4, /blog/5, /blog/6, /blog/8, /blog/9, /blog/10 etc.
      {
        source: "/blog/:id(\\d+)",
        destination: "/blog",
        permanent: true,
      },
      // Trailing slash variants of numeric blog IDs
      {
        source: "/blog/:id(\\d+)/",
        destination: "/blog",
        permanent: true,
      },

      // ── Trailing slash fixes ───────────────────────────────────────────────
      {
        source: "/about/",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/careers/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/blog/",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/work/",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/contact/",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/privacy/",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/terms/",
        destination: "/terms",
        permanent: true,
      },

      // ── Deleted career pages → /careers ───────────────────────────────────
      // These positions no longer exist — redirect to careers listing
      {
        source: "/careers/devops-engineer",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/devops-engineer/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/content-writer",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/content-writer/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/sales-executive",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/sales-executive/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/ui-ux-designer",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/ui-ux-designer/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/backend-developer",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/backend-developer/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/frontend-intern",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/frontend-intern/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/marketing-intern",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/marketing-intern/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/project-manager",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/project-manager/",
        destination: "/careers",
        permanent: true,
      },
      {
        source: "/careers/digital-marketing-manager/",
        destination: "/careers",
        permanent: true,
      },

      // ── /faq → homepage (FAQ section is on homepage) ──────────────────────
      {
        source: "/faq",
        destination: "/#faq",
        permanent: true,
      },
      // /product-workflow → homepage "How We Work" section
      {
        source: "/product-workflow",
        destination: "/#how-we-work",
        permanent: true,
      },
      // /case-studies → /work
      {
        source: "/case-studies",
        destination: "/work",
        permanent: true,
      },
      // /product/?id=mastering-crm-guide → /blog
      {
        source: "/product",
        has: [{ type: "query", key: "id", value: "mastering-crm-guide" }],
        destination: "/blog",
        permanent: true,
      },
      // /product/?id=navigating-crm-excellence → /blog
      {
        source: "/product",
        has: [{ type: "query", key: "id", value: "navigating-crm-excellence" }],
        destination: "/blog",
        permanent: true,
      },
      // /product → /prebuilt (generic catch-all for /product)
      {
        source: "/product",
        destination: "/prebuilt",
        permanent: true,
      },
      // /services → /customized
      {
        source: "/services",
        destination: "/customized",
        permanent: true,
      },
      // Old pSEO path redirects to flat URLs
      {
        source: "/services/seo-company-in-:city",
        destination: "/seo-company-:city",
        permanent: true,
      },
      {
        source: "/services/digital-marketing-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      {
        source: "/services/website-development-in-:city",
        destination: "/website-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/shopify-development-in-:city",
        destination: "/shopify-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/wordpress-development-in-:city",
        destination: "/wordpress-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/ai-automation-in-:city",
        destination: "/ai-automation-company-:city",
        permanent: true,
      },
      {
        source: "/services/social-media-agency-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      {
        source: "/services/google-ads-agency-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      {
        source: "/services/meta-ads-agency-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      {
        source: "/services/ui-ux-design-in-:city",
        destination: "/ui-ux-design-company-:city",
        permanent: true,
      },
      {
        source: "/services/mobile-app-development-in-:city",
        destination: "/mobile-app-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/ecommerce-development-in-:city",
        destination: "/shopify-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/branding-agency-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      {
        source: "/services/lead-generation-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      {
        source: "/services/react-development-in-:city",
        destination: "/react-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/mern-stack-development-in-:city",
        destination: "/mern-stack-development-:city",
        permanent: true,
      },
      {
        source: "/services/custom-software-in-:city",
        destination: "/custom-software-:city",
        permanent: true,
      },
      {
        source: "/services/nextjs-development-in-:city",
        destination: "/react-development-company-:city",
        permanent: true,
      },
      {
        source: "/services/node-development-in-:city",
        destination: "/custom-software-:city",
        permanent: true,
      },
      {
        source: "/services/performance-marketing-in-:city",
        destination: "/digital-marketing-agency-:city",
        permanent: true,
      },
      // Catch-all fallback for any unmapped /services/ path
      {
        source: "/services/:path*",
        destination: "/customized",
        permanent: true,
      },
      // Catch-all fallback for /product/:path*
      {
        source: "/product/:path*",
        destination: "/prebuilt",
        permanent: true,
      },
      // Catch-all fallback for /projects/:path* and /case-studies/:path*
      {
        source: "/projects/:path*",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/case-studies/:path*",
        destination: "/work",
        permanent: true,
      },
      // Catch-all fallback for legacy blog path aliases
      {
        source: "/blog-posts/:path*",
        destination: "/blog",
        permanent: true,
      },
      // Common legacy aliases
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/terms-and-conditions",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/refunds",
        destination: "/refund-policy",
        permanent: true,
      },
      // /cookie-policy → /privacy
      {
        source: "/cookie-policy",
        destination: "/privacy",
        permanent: true,
      },
      // /support → /contact
      {
        source: "/support",
        destination: "/contact",
        permanent: true,
      },
      // Trailing slash variants — Google crawls both with and without trailing slash
      {
        source: "/faq/",
        destination: "/#faq",
        permanent: true,
      },
      {
        source: "/product-workflow/",
        destination: "/#how-we-work",
        permanent: true,
      },
      {
        source: "/case-studies/",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/projects/",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/support/",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/cookie-policy/",
        destination: "/privacy",
        permanent: true,
      },
      // Redirect old WeCare slug variants → clean slug
      {
        source: "/customized/wecare",
        destination: "/customized/wecare-trusted-nanny-caregiver-booking-platform",
        permanent: true,
      },
      {
        source: "/customized/wecare%E2%80%94trusted-nanny-%26-caregiver-booking-platform",
        destination: "/customized/wecare-trusted-nanny-caregiver-booking-platform",
        permanent: true,
      },
      // Redirect old reverie slugs to bestreverie-tech
      {
        source: "/custom-projects/reverie",
        destination: "/customized/bestreverie-tech",
        permanent: true,
      },
      {
        source: "/customized/reverie",
        destination: "/customized/bestreverie-tech",
        permanent: true,
      },
      // /custom-projects/* → /customized/* (old route name)
      {
        source: "/custom-projects/:slug",
        destination: "/customized/:slug",
        permanent: true,
      },
      {
        source: "/custom-projects",
        destination: "/customized",
        permanent: true,
      },
      // Catch-all: any /careers/:slug/ with trailing slash → /careers/:slug
      {
        source: "/careers/:slug/",
        destination: "/careers/:slug",
        permanent: true,
      },
    ];
  },

  // Security headers for better SEO and security score
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  // Strip console logs in production, keeping error logs
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },

  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;

