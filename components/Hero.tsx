"use client";

import React from "react";

export default function LandingHero() {
    const sectionStyle: React.CSSProperties = {
        padding: "160px 2rem 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#f2f8ff",
        background: "radial-gradient(circle at 10% -5%, #d8ebff 0, transparent 40%), radial-gradient(circle at 90% 20%, #d7fff8 0, transparent 35%), #f2f8ff",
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
        color: "#0f8f82",
        fontWeight: 700,
        marginBottom: "1rem",
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "clamp(2.5rem, 5vw, 4rem)",
        fontWeight: 800,
        color: "#0f2233",
        lineHeight: 1.1,
        marginBottom: "1.5rem",
        fontFamily: "var(--font-space-grotesk), sans-serif",
    };

    const subtitleStyle: React.CSSProperties = {
        fontSize: "clamp(1.1rem, 2vw, 1.25rem)",
        color: "#4f677a",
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
        backgroundColor: "#0056b3",
        color: "#fff",
        padding: "0.8rem 2rem",
        borderRadius: "0.85rem",
        textDecoration: "none",
        fontWeight: 700,
        fontSize: "1rem",
        boxShadow: "0 8px 20px rgba(0, 86, 179, 0.25)",
        transition: "transform 0.2s ease",
    };

    const secondaryBtnStyle: React.CSSProperties = {
        backgroundColor: "#fff",
        color: "#0056b3",
        padding: "0.8rem 2rem",
        borderRadius: "0.85rem",
        textDecoration: "none",
        fontWeight: 700,
        fontSize: "1rem",
        border: "1px solid #cfe0f1",
        transition: "transform 0.2s ease",
    };

    return (
        <section style={sectionStyle}>
            <div style={contentStyle} data-aos="fade-up">
                <p style={eyebrowStyle}>Hospital Management Excellence</p>
                <h1 style={titleStyle}>
                    Unified Care, <br />
                    <span style={{ color: "#0056b3" }}>Simplified Operations.</span>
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
