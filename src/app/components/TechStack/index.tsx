import techData from "../../../utils/potfolio.json";
import { motion } from "framer-motion";

export default function TechStack() {
    return (
        <section className="relative w-full py-12 px-6 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-4xl mx-auto">
                {/* Heading */}
                <div className="mb-24">
                    <h2 className="text-4xl font-semibold mb-4 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                        {techData.title}
                    </h2>
                    <p className="text-white/60 text-base">{techData.subtitle}</p>
                </div>

                {/* Categories */}
                <div className="space-y-20">
                    {techData.categories.map((category, index) => (
                        <div key={index}>
                            {/* Category Label */}
                            <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-10">
                                {category.name}
                            </h3>

                            {/* Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {category.items.map((item, i) => (
                                    <div
                                        key={i}
                                        className="group relative h-12 flex items-center justify-center
                 text-sm text-white/80
                 rounded-md
                 border border-white/10
                 bg-white/[0.02]
                 backdrop-blur-sm
                 transition-all duration-300
                 hover:-translate-y-1
                 hover:border-purple-500/40
                 hover:text-white"
                                    >
                                        {/* Glow effect */}
                                        <div
                                            className="absolute inset-0 rounded-md opacity-0 
                      group-hover:opacity-100
                      bg-gradient-to-r from-purple-500/10 to-pink-500/10
                      transition-opacity duration-300"
                                        />

                                        <span className="relative z-10">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
