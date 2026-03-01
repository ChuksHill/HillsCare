"use client";

import React from "react";

const features = [
    {
        title: "Appointment Management",
        description: "Streamline patient journeys with our intelligent booking system. From automated SMS reminders to real-time provider schedule synchronization, we minimize wait times and eliminate overbooking, ensuring a seamless experience for both staff and patients.",
        icon: "📅",
    },
    {
        title: "Electronic Health Records",
        description: "Access a centralized, 360-degree view of patient history, including longitudinal clinical data, laboratory results with trend analysis, and high-resolution diagnostic imaging—all protected by military-grade encryption and rigorous compliance standards.",
        icon: "🏥",
    },
    {
        title: "Billing & Revenue Cycle",
        description: "Modernize your financial operations with automated billing workflows that integrate directly with insurance providers for instant eligibility verification. Our system reduces claim denials and simplifies invoicing with transparent, real-time reporting.",
        icon: "💳",
    },
    {
        title: "Global Supply Chain",
        description: "Maintain absolute control over your hospital's inventory with real-time tracking of medication stock levels, expiry date monitoring, and automated procurement workflows. Ensure the right supplies are always available when and where they are needed most.",
        icon: "💊",
    },
];

export default function LandingFeatures() {
    const sectionStyle: React.CSSProperties = {
        padding: "100px 2rem",
        backgroundColor: "hsl(var(--background))",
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
        textAlign: "left", // Align with logo
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "clamp(2rem, 3.5vw, 2.5rem)",
        fontWeight: 800,
        color: "hsl(var(--foreground))",
        marginBottom: "1rem",
        fontFamily: "var(--font-space-grotesk), sans-serif",
    };

    const subtitleStyle: React.CSSProperties = {
        fontSize: "1.1rem",
        color: "hsl(var(--muted-foreground))",
        maxWidth: "800px", // Increased to allow more room for expanded text
        margin: "0", // Align with title
    };

    const listStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "4rem",
        width: "100%",
    };

    const itemStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        padding: "0", // Removed padding that caused slight shift
    };

    const iconTitleWrapper: React.CSSProperties = {
        display: "flex",
        alignItems: "center",
        gap: "1.25rem",
    };

    const iconStyle: React.CSSProperties = {
        fontSize: "2.5rem",
        backgroundColor: "hsl(var(--muted))",
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--radius)",
        border: "1px solid hsl(var(--border))",
    };

    const cardTitleStyle: React.CSSProperties = {
        fontSize: "1.5rem",
        fontWeight: 700,
        color: "hsl(var(--foreground))",
        fontFamily: "var(--font-space-grotesk), sans-serif",
    };

    const cardDescStyle: React.CSSProperties = {
        fontSize: "1.15rem",
        color: "hsl(var(--muted-foreground))",
        lineHeight: 1.8,
        marginLeft: "calc(60px + 1.25rem)", // Indent description to align with title after icon
        maxWidth: "800px", // Align with subtitle
    };

    return (
        <section id="features" style={sectionStyle}>
            <div style={containerStyle}>
                <div style={headerStyle} data-aos="fade-up">
                    <h2 style={titleStyle}>Comprehensive Healthcare Solutions</h2>
                    <p style={subtitleStyle}>
                        A unified suite of clinical modules built for modern hospitals.
                    </p>
                </div>
                118:
                <div style={listStyle}>
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            style={itemStyle}
                            data-aos="fade-up"
                            data-aos-delay={idx * 50}
                        >
                            <div style={iconTitleWrapper}>
                                <div style={iconStyle}>{feature.icon}</div>
                                <h3 style={cardTitleStyle}>{feature.title}</h3>
                            </div>
                            <p style={cardDescStyle}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
