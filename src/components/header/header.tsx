"use client";

import { useState, useEffect } from "react";
import portfolioData from "../../utils/potfolio.json";

export default function Header() {
    const { logo, navLinks } = portfolioData.headerSection;

    const [active, setActive] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    // Detect active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = navLinks.map((link) =>
                document.querySelector(link.href)
            );

            sections.forEach((section, index) => {
                if (!section) return;

                const rect = section.getBoundingClientRect();
                if (rect.top <= 120 && rect.bottom >= 120) {
                    setActive(navLinks[index].href);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [navLinks]);

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/80">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

                {/* Logo */}
                <h1 className="text-lg font-semibold tracking-wide">
                    {logo}
                </h1>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 text-[16px] lg:text-[18px]">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.href}
                            className={`transition ${active === link.href
                                    ? "text-white"
                                : "text-white hover:text-[#0243CB]"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 px-6 py-6 space-y-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="block text-gray-300 hover:text-white"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}