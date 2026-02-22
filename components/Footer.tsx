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

    const footerStyle: React.CSSProperties = {
        backgroundColor: "#0a1f44",
        padding: "80px 2rem 40px",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "auto",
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
        color: "#b0c4de",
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
    };

    const linkStyle: React.CSSProperties = {
        color: "#b0c4de",
        textDecoration: "none",
        fontSize: "0.9rem",
        transition: "color 0.2s ease",
    };

    const bottomStyle: React.CSSProperties = {
        width: "100%",
        maxWidth: "1160px",
        borderTop: "1px solid rgba(176, 196, 222, 0.1)",
        paddingTop: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "0.85rem",
        color: "#b0c4de",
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
        border: "1px solid rgba(176, 196, 222, 0.25)",
        backgroundColor: "#0a1f44",
        color: "#fff",
        fontSize: "1.2rem",
        fontWeight: 800,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "0 10px 20px rgba(10, 31, 68, 0.35)",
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
                    <HillsCareLogo variant="dark" />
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
