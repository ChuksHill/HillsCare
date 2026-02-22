"use client";

import React from "react";
import AuthModal from "@/components/AuthModal";

export default function AuthPage() {
    const [isAuthOpen, setIsAuthOpen] = React.useState(true);

    const pageStyle: React.CSSProperties = {
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: "radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)",
        backgroundSize: "40px 40px",
    };

    return (
        <div style={pageStyle}>
            <AuthModal
                isOpen={true}
                onClose={() => (window.location.href = "/")}
            />
        </div>
    );
}
