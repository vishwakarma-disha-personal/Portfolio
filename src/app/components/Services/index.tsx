"use client";

import { motion } from "framer-motion";
import portfolioData from "../../../utils/potfolio.json";

export default function Services() {
    const { title, services } = portfolioData.servicesSection;

    return (
        <section className="py-20 lg:py-28 px-6 text-center">
            <h2 className="text-4xl font-bold mb-16">
                {title}
            </h2>

            <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                {services.map((service: any) => (
                    <motion.div
                        key={service.id}
                        whileHover={{ y: -10 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl"
                    >
                        <h3 className="text-2xl font-semibold mb-4">
                            {service.title} 
                        </h3>
                        <p className="text-gray-400">
                            {service.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}