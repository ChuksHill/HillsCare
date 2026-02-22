"use client";

import { useEffect, type ReactNode } from "react";

type AosProps = {
    children: ReactNode;
};

export default function Aos({ children }: AosProps) {
    useEffect(() => {
        // Initial setup for AOS elements
        const elements = Array.from(
            document.querySelectorAll<HTMLElement>("[data-aos]"),
        );

        elements.forEach((element) => {
            const delay = element.dataset.aosDelay;
            if (delay) {
                element.style.transitionDelay = `${delay}ms`;
            }
            element.classList.add("aos-init");
        });

        // Observer for scroll animations
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("aos-animate");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return <>{children}</>;
}
