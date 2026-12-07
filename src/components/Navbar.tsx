"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import StrategyCallLink from "@/components/StrategyCallLink";

const WHATSAPP_HREF = "https://wa.me/919461330819?text=Hi%20StitchByte%2C%20I%20would%20like%20to%20talk%20about%20my%20project.";

// lucide-react has no WhatsApp brand icon, so draw it inline.
function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
    );
}

// Each service links to the page that sells it. /ui-ux is the design page; there is no separate graphic-design page.
const serviceLinks = [
    { href: "/website-development", label: "Websites", desc: "Business sites, Shopify and custom builds" },
    { href: "/meta-ads", label: "Meta Ads and Social Media", desc: "Paid campaigns that bring in enquiries" },
    { href: "/automation", label: "Automation", desc: "WhatsApp, CRM and workflow automation" },
    { href: "/ui-ux", label: "Graphic Design and UI/UX", desc: "Brand visuals and product design" },
];

const mainLinks = [
    { href: "/prebuilt", label: "Ready-made Software" },
    { href: "/work", label: "Work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
];

const serviceRoots = serviceLinks.map((s) => s.href);

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const servicesRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path || (path !== "/" && !!pathname?.startsWith(path + "/"));
    const servicesActive = serviceRoots.some(isActive);

    // Close the desktop dropdown on outside click or Escape.
    useEffect(() => {
        if (!servicesOpen) return;
        const onDown = (e: MouseEvent) => {
            if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setServicesOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [servicesOpen]);

    const linkClass = (active: boolean) =>
        `text-sm font-medium whitespace-nowrap transition-colors ${active ? "text-black font-semibold" : "text-gray-800 hover:text-black"}`;

    const ctaClass =
        "inline-flex shrink-0 items-center gap-2 px-5 py-2.5 bg-black hover:bg-neutral-800 text-white text-sm font-medium rounded-full shadow-sm hover:shadow hover:scale-[1.02] active:scale-[0.98] transition-all group";

    return (
        <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 lg:py-6">
            {/* Mobile / tablet nav: logo, WhatsApp, menu */}
            <nav className="lg:hidden bg-white/95 backdrop-blur-xl border border-gray-200 rounded-full px-4 py-3 shadow-sm flex items-center justify-between" aria-label="Main">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/logo-stitchbyte.png"
                        alt="StitchByte"
                        width={110}
                        height={30}
                        className="h-7 w-auto"
                        priority
                    />
                </Link>
                <div className="flex items-center gap-1">
                    <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp"
                        className="p-2 rounded-full text-[#25D366] hover:bg-gray-100 transition-colors"
                    >
                        <WhatsAppIcon className="w-6 h-6" />
                    </a>
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                        aria-label="Toggle menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
                    </button>
                </div>
            </nav>

            {/* Desktop nav: pill with logo + links, one CTA on the right */}
            <div className="hidden lg:flex items-center justify-between gap-4 max-w-7xl mx-auto w-full">
                <nav className="bg-white/95 backdrop-blur-xl border border-gray-200/90 rounded-full pl-6 pr-7 py-2.5 shadow-sm hover:shadow transition-shadow" aria-label="Main">
                    <div className="flex items-center gap-4 xl:gap-7">
                        <Link href="/" className="flex items-center pr-1">
                            <Image
                                src="/logo-stitchbyte.png"
                                alt="StitchByte"
                                width={120}
                                height={32}
                                className="h-7 w-auto"
                                priority
                            />
                        </Link>

                        <div ref={servicesRef} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                            <button
                                type="button"
                                onClick={() => setServicesOpen((o) => !o)}
                                aria-expanded={servicesOpen}
                                aria-haspopup="true"
                                className={`${linkClass(servicesActive)} inline-flex items-center gap-1 cursor-pointer`}
                            >
                                Services
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                            </button>
                            {servicesOpen && (
                                // pt-3 bridges the gap so the hover state isn't lost moving into the panel
                                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80">
                                    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-2">
                                        {serviceLinks.map((s) => (
                                            <Link
                                                key={s.href}
                                                href={s.href}
                                                onClick={() => setServicesOpen(false)}
                                                className={`block rounded-xl px-4 py-3 transition-colors ${isActive(s.href) ? "bg-gray-50" : "hover:bg-gray-50"}`}
                                            >
                                                <span className="block text-sm font-semibold text-gray-900">{s.label}</span>
                                                <span className="block text-xs text-gray-500 mt-0.5">{s.desc}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {mainLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={linkClass(isActive(link.href))}>
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </nav>

                <StrategyCallLink className={ctaClass}>
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </StrategyCallLink>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <>
                    <div className="lg:hidden fixed inset-0 z-30" onClick={() => setMobileMenuOpen(false)} />
                    <div className="lg:hidden absolute top-full left-4 right-4 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-40 overflow-hidden animate-fade-in">
                        <div className="py-2">
                            <button
                                type="button"
                                onClick={() => setMobileServicesOpen((o) => !o)}
                                aria-expanded={mobileServicesOpen}
                                className={`w-full flex items-center justify-between px-5 py-3 font-medium transition-colors cursor-pointer ${servicesActive ? "text-gray-900 bg-gray-50" : "text-gray-700 hover:bg-gray-50"}`}
                            >
                                Services
                                <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                            </button>
                            {mobileServicesOpen &&
                                serviceLinks.map((s) => (
                                    <Link
                                        key={s.href}
                                        href={s.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`block pl-9 pr-5 py-2.5 text-sm transition-colors ${isActive(s.href) ? "text-gray-900 bg-gray-50 font-medium" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}
                                    >
                                        {s.label}
                                    </Link>
                                ))}
                            {mainLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block px-5 py-3 transition-colors font-medium ${isActive(link.href) ? "text-gray-900 bg-gray-50" : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="p-3 border-t border-gray-100" onClick={() => setMobileMenuOpen(false)}>
                                <StrategyCallLink className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-black text-white text-sm font-medium rounded-xl hover:bg-neutral-800 transition-colors shadow-xs">
                                    <span>Book a Free Strategy Call</span>
                                    <ArrowRight className="w-4 h-4" />
                                </StrategyCallLink>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </header>
    );
}
