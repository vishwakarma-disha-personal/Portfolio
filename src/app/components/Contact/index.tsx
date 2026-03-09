"use client";

import portfolioData from "../../../utils/potfolio.json";
import { motion } from "framer-motion";

export default function Contact() {
    const contactData = portfolioData.contactData;
    return (
        <section id="contact" className="relative w-full py-32 px-6 overflow-hidden bg-black">

            {/* Background Glow */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">

                {/* LEFT SIDE */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl font-semibold leading-tight mb-8">
                        {contactData.title}
                    </h2>

                    <p className="text-white/60 mb-6">
                        {contactData.email}
                    </p>

                    <p className="text-white/70 mb-10 max-w-md">
                        {contactData.description}
                    </p>

                    {/* Social Buttons */}
                    <div className="flex flex-wrap gap-4">
                        {contactData.socials.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                className="px-4 py-2 rounded-lg border border-white/10 text-sm text-white/80 hover:border-purple-500/40 hover:bg-white/[0.03] transition-all duration-300">
                                {social.name}
                            </a>
                        ))}
                    </div>
                </motion.div>

                {/* RIGHT SIDE FORM */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <form className="space-y-6">

                        <div className="grid sm:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/40 focus:border-purple-500/50 outline-none transition-all"
                            />

                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/40 focus:border-purple-500/50 outline-none transition-all"
                            />
                        </div>

                        <textarea
                            rows={5}
                            placeholder="Your Message"
                            className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/40 focus:border-purple-500/50 outline-none transition-all"
                        />

                        {/* Tags */}
                        <div className="flex gap-4 flex-wrap">
                            {contactData.tags.map((tag, index) => (
                                <div
                                    key={index}
                                    className="px-4 py-2 rounded-lg border border-white/10 text-sm text-white/70 bg-white/[0.03]"
                                >
                                    {tag}
                                </div>
                            ))}
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="mt-4 px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium hover:opacity-90 transition-all duration-300"
                        >
                            Send Message →
                        </button>

                    </form>
                </motion.div>

            </div>
        </section>
    );
}