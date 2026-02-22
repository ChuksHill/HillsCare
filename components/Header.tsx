"use client";

import React from "react";
import HillsCareLogo from "./HillsCareLogo";

interface HeaderProps {
    onSignInClick: () => void;
}

export default function LandingHeader({ onSignInClick }: HeaderProps) {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const headerStyle: React.CSSProperties = {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "1rem 2rem",
        backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
        backdropFilter: isScrolled ? "blur(10px)" : "none",
        boxShadow: isScrolled ? "0 2px 20px rgba(0, 0, 0, 0.05)" : "none",
        transition: "all 0.3s ease",
        display: "flex",
        justifyContent: "center",
    };

    const containerStyle: React.CSSProperties = {
        maxWidth: "1160px",
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    };

    const navStyle: React.CSSProperties = {
        display: "flex",
        gap: "2rem",
        alignItems: "center",
    };

    const linkStyle: React.CSSProperties = {
        color: "#0f2233",
        textDecoration: "none",
        fontWeight: 600,
        fontSize: "0.95rem",
        transition: "color 0.2s ease",
    };

    const btnStyle: React.CSSProperties = {
        backgroundColor: "#0056b3",
        color: "#fff",
        padding: "0.6rem 1.25rem",
        borderRadius: "0.75rem",
        border: "none",
        fontWeight: 700,
        fontSize: "0.9rem",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        boxShadow: "0 4px 12px rgba(0, 86, 179, 0.2)",
        cursor: "pointer",
    };

    return (
        <header style={headerStyle}>
            <div style={containerStyle}>
                <a href="/" style={{ textDecoration: "none" }}>
                    <HillsCareLogo />
                </a>
                <nav style={navStyle}>
                    <a href="#features" style={linkStyle}>Features</a>
                    <a href="#about" style={linkStyle}>About</a>
                    <button onClick={onSignInClick} style={btnStyle}>Sign In</button>
                </nav>
            </div>
        </header>
    );
}
