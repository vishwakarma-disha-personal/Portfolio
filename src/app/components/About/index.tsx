"use client";

import portfolioData from "../../../utils/potfolio.json";

export default function About() {
    const aboutData = portfolioData.aboutSection;

    return (
        <>
            {aboutData.map((section) => (
                <section
                    key={section.id}
                    id="about"
                    className="py-32 px-6 max-w-4xl mx-auto text-center lg:text-left"
                >
                    {/* Title */}
                    <h2 className="text-4xl font-bold mb-6">
                        {section.title}
                    </h2>

                    {/* Headline */}
                    <p className="text-xl text-gray-300 mb-8">
                        {section.headline}
                    </p>

                    {/* Paragraphs */}
                    {section.paragraphs.map((para, index) => (
                        <p
                            key={index}
                            className="text-gray-400 text-lg leading-relaxed mb-6"
                        >
                            {para}
                        </p>
                    ))}
                </section>
            ))}
        </>
    );
}