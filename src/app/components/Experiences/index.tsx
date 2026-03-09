"use client";

import experienceData from "../../../utils/potfolio.json";

export default function WorkExperience() {
    return (
        <section id="experience" className="bg-black text-white py-24 px-6">
            <div className="max-w-6xl mx-auto">

                {/* Title */}
                <div className="flex items-center gap-4 mb-16">
                    <div className="w-6 h-6 border border-pink-500 rotate-45"></div>
                    <h2 className="text-3xl font-semibold">
                        {experienceData.title}
                    </h2>
                </div>

                {/* Experience List */}
                {experienceData.experiences.map((exp, index) => (
                    <div
                        key={index}
                        className={`grid md:grid-cols-2 gap-12 ${index !== experienceData.experiences.length - 1
                                ? "mb-16"
                                : ""
                            }`}
                    >
                        {/* Left Column */}
                        <div>
                            <h3 className="text-lg font-semibold">
                                {exp.role}
                            </h3>

                            <p className="text-pink-400 text-sm italic">
                                {exp.company}
                            </p>

                            <div className="mt-4 text-sm text-white/70 flex items-center gap-2">
                                <span className="w-2 h-2 bg-white rounded-full"></span>
                                {exp.duration}
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4 text-sm text-white/80 leading-relaxed">
                            {exp.description.map((point, i) => (
                                <p key={i}>{point}</p>
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
}