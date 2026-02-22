"use client";

import React from "react";
import HillsCareLogo from "./HillsCareLogo";

export default function LandingFooter() {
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

    const brandTitleStyle: React.CSSProperties = {
        fontSize: "1.5rem",
        fontWeight: 800,
        marginBottom: "1rem",
        color: "#fff",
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
        gap: "1rem",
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
                <div style={{ display: "flex", gap: "2rem" }}>
                    <a href="#" style={linkStyle}>Privacy Policy</a>
                    <a href="#" style={linkStyle}>Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
