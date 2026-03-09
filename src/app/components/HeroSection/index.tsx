"use client";

import portfolioData from "../../../utils/potfolio.json";

export default function Hero() {
    const heroSection = portfolioData.heroSection;

    return (
        <>
            {heroSection.map((section) => (
                <section
                    key={section.id}
                    className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32 overflow-hidden bg-black"
                >
                    {/* Background Glow */}
                    <div className="absolute w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] top-[-100px] -z-10"></div>
                    <div className="absolute w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[120px] bottom-[-150px] -z-10"></div>

                    {/* Tagline */}
                    <p className="text-sm tracking-widest text-gray-400 uppercase mb-6">
                        {section.tagline}
                    </p>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
                        Hi, I’m{" "}
                        <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                            {section.name}
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-8 text-gray-200 text-lg md:text-xl max-w-3xl leading-relaxed">
                        {section.description}
                    </p>

                    {/* Buttons */}
                    <div className="mt-12 flex gap-6 flex-wrap justify-center">
                        {section.buttons.map((btn) => (
                            <a
                                key={btn.id}
                                href={btn.href}
                                className={`px-8 py-3 rounded-xl font-medium transition ${btn.type === "primary"
                                        ? "bg-white text-black hover:scale-105"
                                        : "border border-white/20 hover:bg-white/10"
                                    }`}
                            >
                                {btn.text}
                            </a>
                        ))}
                    </div>
                </section>
            ))}
        </>
    );
}