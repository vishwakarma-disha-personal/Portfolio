"use client";
import { motion } from "framer-motion";
import loaderData from "../../../utils/potfolio.json";

export default function Loader() {
    return (
        <>
            {loaderData.loaderText.map((item) => (
                <motion.div
                    key={item.id}
                    className="fixed inset-0 bg-black flex items-center justify-center z-50"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.h1
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1 }}
                        className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent"
                    >
                        {item.text}
                    </motion.h1>
                </motion.div>
            ))}
        </>
    );
}