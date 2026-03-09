"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "../Loader";
import Cursor from "../Cursor";

export default function Providers({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 2000);
    }, []);

    return (
        <div className="bg-gradient-to-br from-[#3B1E54] via-black to-[#2a004f] text-white overflow-x-hidden">

            {loading && <Loader />}

            <Cursor />
            {/* <ScrollProgress /> */}

            <AnimatePresence mode="wait">
                {/* <PageTransition> */}
                    {children}
                {/* </PageTransition> */}
            </AnimatePresence>
        </div>
    );
}