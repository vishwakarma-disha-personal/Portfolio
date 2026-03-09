"use client";

import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import portfolioData from "../../../utils/potfolio.json";

export default function Projects() {
    const { title, projects } = portfolioData.projectsSection;

    return (
        <section id="projects" className="py-32 px-6">
            <h2 className="text-4xl font-bold text-center mb-20">
                {title}
            </h2>

            <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
                {projects.map((project: any) => (
                    <Tilt key={project.id} glareEnable={true}>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl"
                        >
                            <h3 className="text-2xl font-bold mb-4">
                                {project.title}
                            </h3>
                            <p className="text-gray-400">
                                {project.description}
                            </p>
                        </motion.div>
                    </Tilt>
                ))}
            </div>
        </section>
    );
}