"use client";

import React from "react";

interface LogoProps {
    showText?: boolean;
}

export default function HillsCareLogo({ showText = true }: LogoProps) {
    const iconColor = "hsl(var(--primary))";
    const accentColor = "#10b981"; // Vibrant Emerald Green
    const textColor = "hsl(var(--foreground))";

    const containerStyle: React.CSSProperties = {
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        textDecoration: "none",
    };

    const svgStyle: React.CSSProperties = {
        width: "32px",
        height: "32px",
        flexShrink: 0,
    };

    const textStyle: React.CSSProperties = {
        fontSize: "1.4rem",
        fontWeight: 500,
        color: textColor,
        fontFamily: "var(--font-space-grotesk), sans-serif",
        display: "flex",
        alignItems: "center",
    };

    const greenSpanStyle: React.CSSProperties = {
        fontWeight: 800,
        color: accentColor,
    };

    return (
        <div style={containerStyle}>
            <svg
                style={svgStyle}
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <rect width="32" height="32" rx="8" fill="hsl(var(--muted))" />
                <path
                    d="M16 8V24M8 16H24"
                    stroke="hsl(var(--foreground))"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
                <circle cx="16" cy="16" r="4" fill={accentColor} />
            </svg>
            {showText && (
                <span style={textStyle}>
                    Hills<span style={greenSpanStyle}>Care</span>
                </span>
            )}
        </div>
    );
}
