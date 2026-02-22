"use client";

import React from "react";

const details = [
    {
        title: "Our Mission",
        description: "At HillsCare, we are dedicated to empowering healthcare providers with intuitive, state-of-the-art technology. Our mission is to simplify complex clinical workflows, reduce administrative burden, and ultimately save lives through improved operational efficiency.",
        icon: "🎯",
    },
    {
        title: "Global Vision",
        description: "We are building a future where patient data is secure, accessible, and seamlessly integrated across all medical borders. Our vision is a globally connected healthcare ecosystem that leverages AI and real-time data to provide better outcomes for everyone, everywhere.",
        icon: "🌐",
    },
    {
        title: "Patient Centricity",
        description: "Every module we build is meticulously designed with the patient journey at its core. We believe that by providing doctors and nurses with better tools, we directly contribute to a more compassionate, efficient, and patient-focused medical experience.",
        icon: "🤝",
    },
];

export default function About() {
    const sectionStyle: React.CSSProperties = {
        padding: "100px 2rem",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    };

    const containerStyle: React.CSSProperties = {
        maxWidth: "1160px",
        width: "100%",
    };

    const headerStyle: React.CSSProperties = {
        marginBottom: "60px",
        textAlign: "left",
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "clamp(2rem, 3.5vw, 2.5rem)",
        fontWeight: 800,
        color: "#0f2233",
        marginBottom: "1rem",
        fontFamily: "var(--font-space-grotesk), sans-serif",
    };

    const subtitleStyle: React.CSSProperties = {
        fontSize: "1.1rem",
        color: "#4f677a",
        maxWidth: "800px",
        margin: "0",
    };

    const gridStyle: React.CSSProperties = {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", // Favoring 3 columns on desktop
        gap: "2.5rem",
        width: "100%",
    };

    const cardStyle: React.CSSProperties = {
        padding: "3rem 2.5rem",
        borderRadius: "1.5rem",
        backgroundColor: "#f2f8ff",
        border: "1px solid #cfe0f1",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        boxShadow: "0 4px 20px rgba(0, 86, 179, 0.03)",
    };

    const iconStyle: React.CSSProperties = {
        fontSize: "3rem",
        marginBottom: "0.5rem",
    };

    const cardTitleStyle: React.CSSProperties = {
        fontSize: "1.5rem",
        fontWeight: 700,
        color: "#0f2233",
        fontFamily: "var(--font-space-grotesk), sans-serif",
    };

    const cardDescStyle: React.CSSProperties = {
        fontSize: "1.1rem",
        color: "#4f677a",
        lineHeight: 1.7,
    };

    return (
        <section id="about" style={sectionStyle}>
            <div style={containerStyle}>
                <div style={headerStyle} data-aos="fade-up">
                    <h2 style={titleStyle}>The Heart of HillsCare</h2>
                    <p style={subtitleStyle}>
                        A dedicated partner in your journey toward medical excellence.
                    </p>
                </div>

                <div style={gridStyle}>
                    {details.map((detail, idx) => (
                        <div
                            key={idx}
                            style={cardStyle}
                            data-aos="fade-up"
                            data-aos-delay={idx * 100}
                        >
                            <div style={iconStyle}>{detail.icon}</div>
                            <h3 style={cardTitleStyle}>{detail.title}</h3>
                            <p style={cardDescStyle}>{detail.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
