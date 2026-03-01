"use client";

import React from "react";
import HillsCareLogo from "./HillsCareLogo";

export default function LandingFooter() {
    const [showBackToTop, setShowBackToTop] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 280);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    const linkStyle: React.CSSProperties = {
        color: "hsl(var(--muted-foreground))",
        textDecoration: "none",
        fontSize: "0.9rem",
        transition: "color 0.2s ease",
    };

    const footerStyle: React.CSSProperties = {
        backgroundColor: "hsl(var(--muted))",
        padding: "80px 2rem 40px",
        color: "hsl(var(--foreground))",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "auto",
        borderTop: "1px solid hsl(var(--border))",
    };

    const containerStyle: React.CSSProperties = {
        maxWidth: "1160px",
        width: "100%",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "4rem",
        marginBottom: "60px",
    };

    const brandColStyle: React.CSSProperties = {
        gridColumn: "span 2",
    };

    const brandDescStyle: React.CSSProperties = {
        fontSize: "0.95rem",
        lineHeight: 1.6,
        color: "hsl(var(--muted-foreground))",
        maxWidth: "320px",
    };

    const linkColStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
    };

    const linkHeaderStyle: React.CSSProperties = {
        fontSize: "1rem",
        fontWeight: 700,
        marginBottom: "0.5rem",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
        color: "hsl(var(--foreground))",
    };

    const bottomStyle: React.CSSProperties = {
        width: "100%",
        maxWidth: "1160px",
        borderTop: "1px solid hsl(var(--border))",
        paddingTop: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "0.85rem",
        color: "hsl(var(--muted-foreground))",
        flexWrap: "wrap",
        gap: "0.75rem 2rem",
    };

    const legalLinksStyle: React.CSSProperties = {
        display: "flex",
        gap: "2rem",
        alignItems: "center",
    };

    const backToTopStyle: React.CSSProperties = {
        position: "fixed",
        right: "20px",
        bottom: "24px",
        width: "44px",
        height: "44px",
        borderRadius: "999px",
        border: "1px solid hsl(var(--border))",
        backgroundColor: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
        fontSize: "1.2rem",
        fontWeight: 800,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)",
        opacity: showBackToTop ? 1 : 0,
        transform: showBackToTop ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 0.25s ease, transform 0.25s ease",
        pointerEvents: showBackToTop ? "auto" : "none",
        zIndex: 1200,
    };

    return (
        <footer style={footerStyle}>
            <div style={containerStyle}>
                <div style={brandColStyle}>
                    <HillsCareLogo />
                    <p style={brandDescStyle}>
                        Modern Hospital Management System designed to bridge the gap between
                        clinical care and administrative excellence.
                    </p>
                </div>

                <div style={linkColStyle}>
                    <h4 style={linkHeaderStyle}>Solutions</h4>
                    <a href="#" style={linkStyle}>Appointments</a>
                    <a href="#" style={linkStyle}>EHR & Data</a>
                    <a href="#" style={linkStyle}>Revenue Cycle</a>
                    <a href="#" style={linkStyle}>Clinical Flow</a>
                </div>

                <div style={linkColStyle}>
                    <h4 style={linkHeaderStyle}>Support</h4>
                    <a href="#" style={linkStyle}>Documentation</a>
                    <a href="#" style={linkStyle}>Help Center</a>
                    <a href="#" style={linkStyle}>System Status</a>
                    <a href="#" style={linkStyle}>Contact Sales</a>
                </div>
            </div>

            <div style={bottomStyle}>
                <p>&copy; {new Date().getFullYear()} HillsCare HMS. All rights reserved.</p>
                <div style={legalLinksStyle}>
                    <a href="#" style={linkStyle}>Privacy Policy</a>
                    <a href="#" style={linkStyle}>Terms of Service</a>
                </div>
            </div>

            <button
                type="button"
                onClick={scrollToTop}
                style={backToTopStyle}
                aria-label="Back to top"
                title="Back to top"
            >
                ^
            </button>
        </footer>
    );
}
