"use client";
import { useEffect } from "react";

export default function Cursor() {
    useEffect(() => {
        const cursor = document.createElement("div");
        cursor.className =
            "fixed w-8 h-8 rounded-full border border-pink-400 pointer-events-none z-50 transition-transform duration-150";
        document.body.appendChild(cursor);

        const move = (e: MouseEvent) => {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        };

        window.addEventListener("mousemove", move);

        return () => {
            window.removeEventListener("mousemove", move);
            cursor.remove();
        };
    }, []);

    return null;
}