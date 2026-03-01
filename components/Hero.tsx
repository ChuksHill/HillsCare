"use client";

import React from "react";

export default function LandingHero() {
    const sectionStyle: React.CSSProperties = {
        padding: "160px 2rem 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "hsl(var(--hero-bg))",
        background: "radial-gradient(circle at 10% -5%, hsl(var(--hero-gradient-1)) 0, transparent 40%), radial-gradient(circle at 90% 20%, hsl(var(--hero-gradient-2)) 0, transparent 35%), hsl(var(--hero-bg))",
        minHeight: "80vh",
        justifyContent: "center",
    };

    const contentStyle: React.CSSProperties = {
        maxWidth: "800px",
        width: "100%",
    };

    const eyebrowStyle: React.CSSProperties = {
        fontSize: "0.85rem",
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        color: "#10b981", // Accent Green
        fontWeight: 700,
        marginBottom: "1rem",
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "clamp(2.5rem, 5vw, 4rem)",
        fontWeight: 800,
        color: "hsl(var(--foreground))",
        lineHeight: 1.1,
        marginBottom: "1.5rem",
        fontFamily: "var(--font-space-grotesk), sans-serif",
    };

    const subtitleStyle: React.CSSProperties = {
        fontSize: "clamp(1.1rem, 2vw, 1.25rem)",
        color: "hsl(var(--muted-foreground))",
        lineHeight: 1.6,
        marginBottom: "2.5rem",
    };

    const btnContainerStyle: React.CSSProperties = {
        display: "flex",
        gap: "1rem",
        justifyContent: "center",
        flexWrap: "wrap",
    };

    const primaryBtnStyle: React.CSSProperties = {
        backgroundColor: "hsl(var(--primary))",
        color: "hsl(var(--primary-foreground))",
        padding: "0.8rem 2rem",
        borderRadius: "var(--radius)",
        textDecoration: "none",
        fontWeight: 700,
        fontSize: "1rem",
        boxShadow: "0 8px 20px hsla(var(--primary) / 0.25)",
        transition: "transform 0.2s ease",
    };

    const secondaryBtnStyle: React.CSSProperties = {
        backgroundColor: "hsl(var(--background))",
        color: "hsl(var(--primary))",
        padding: "0.8rem 2rem",
        borderRadius: "var(--radius)",
        textDecoration: "none",
        fontWeight: 700,
        fontSize: "1rem",
        border: "1px solid hsl(var(--border))",
        transition: "transform 0.2s ease",
    };

    return (
        <section style={sectionStyle}>
            <div style={contentStyle} data-aos="fade-up">
                <p style={eyebrowStyle}>Hospital Management Excellence</p>
                <h1 style={titleStyle}>
                    Unified Care, <br />
                    <span style={{ color: "hsl(var(--primary))" }}>Simplified Operations.</span>
                </h1>
                <p style={subtitleStyle}>
                    Empower your medical facility with a secure, integrated platform for
                    patient records, billing, and clinical workflows. Built for modern healthcare.
                </p>
                <div style={btnContainerStyle}>
                    <a href="/signup" style={primaryBtnStyle}>Get Started Free</a>
                    <a href="#features" style={secondaryBtnStyle}>Explore Features</a>
                </div>
            </div>
        </section>
    );
}
