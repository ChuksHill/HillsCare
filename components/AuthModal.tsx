"use client";

import React, { useState } from "react";
import HillsCareLogo from "./HillsCareLogo";
import { supabase } from "@/lib/supabase";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialView?: "signin" | "signup" | "forgot-password";
}

export default function AuthModal({ isOpen, onClose, initialView = "signin" }: AuthModalProps) {
    const [view, setView] = useState<"signin" | "signup" | "forgot-password">(initialView);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    // Form inputs state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showSignInPassword, setShowSignInPassword] = useState(false);
    const [showSignUpPassword, setShowSignUpPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    if (!isOpen) return null;

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const getPasswordStrength = (pass: string) => {
        if (pass.length === 0) return { score: 0, label: "" };
        let score = 0;
        if (pass.length >= 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;

        const labels = ["Weak", "Fair", "Good", "Strong"];
        return { score, label: labels[score - 1] || "Very Weak" };
    };

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);
        if (!validateEmail(email)) return setMessage({ type: "error", text: "Please enter a valid email address." });

        setIsLoading(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        setIsLoading(false);

        if (error) {
            setMessage({ type: "error", text: error.message });
        } else {
            setMessage({ type: "success", text: "Successfully signed in!" });
            setTimeout(onClose, 1500);
        }
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (!validateEmail(email)) return setMessage({ type: "error", text: "Invalid email format." });

        const strength = getPasswordStrength(password);
        if (strength.score < 3) return setMessage({ type: "error", text: "Please use a stronger password (include uppercase, numbers, and symbols)." });

        if (password !== confirmPassword) return setMessage({ type: "error", text: "Passwords do not match." });

        setIsLoading(true);
        const { error } = await supabase.auth.signUp({
            email,
            password,
        });
        setIsLoading(false);

        if (error) {
            setMessage({ type: "error", text: error.message });
        } else {
            setMessage({ type: "success", text: "Registration successful! Please check your email for verification." });
        }
    };

    const handlePasswordReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);
        if (!validateEmail(email)) return setMessage({ type: "error", text: "Invalid email format." });

        setIsLoading(true);
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth/callback`,
        });
        setIsLoading(false);

        if (error) {
            setMessage({ type: "error", text: error.message });
        } else {
            setMessage({ type: "success", text: "Password reset link sent to your email." });
        }
    };

    const overlayStyle: React.CSSProperties = {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(15, 34, 51, 0.7)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
        padding: "1rem",
    };

    const modalStyle: React.CSSProperties = {
        backgroundColor: "#fff",
        borderRadius: "1.5rem",
        width: "100%",
        maxWidth: "450px",
        padding: "2.5rem",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        position: "relative",
        animation: "slideUp 0.3s ease-out",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
    };

    const alertStyle: React.CSSProperties = {
        padding: "0.75rem 1rem",
        borderRadius: "0.75rem",
        fontSize: "0.9rem",
        fontWeight: 500,
        textAlign: "center",
        backgroundColor: message?.type === "error" ? "#fff5f5" : "#f0fff4",
        color: message?.type === "error" ? "#e53e3e" : "#38a169",
        border: `1px solid ${message?.type === "error" ? "#feb2b2" : "#9ae6b4"}`,
    };

    const closeBtnStyle: React.CSSProperties = {
        position: "absolute",
        top: "1.25rem",
        right: "1.25rem",
        background: "none",
        border: "none",
        fontSize: "1.5rem",
        cursor: "pointer",
        color: "#4f677a",
        padding: "0.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "color 0.2s",
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "1.75rem",
        fontWeight: 800,
        color: "#0f2233",
        fontFamily: "var(--font-space-grotesk), sans-serif",
        textAlign: "center",
    };

    const inputGroupStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
    };

    const labelStyle: React.CSSProperties = {
        fontSize: "0.9rem",
        fontWeight: 600,
        color: "#0f2233",
    };

    const inputStyle: React.CSSProperties = {
        padding: "0.85rem 1rem",
        borderRadius: "0.75rem",
        border: "1px solid #cfe0f1",
        backgroundColor: "#f2f8ff",
        fontSize: "1rem",
        transition: "border-color 0.2s, background-color 0.2s",
        outline: "none",
    };

    const passwordInputStyle: React.CSSProperties = {
        ...inputStyle,
        paddingRight: "3rem",
        width: "100%",
        boxSizing: "border-box",
    };

    const passwordFieldStyle: React.CSSProperties = {
        position: "relative",
        display: "flex",
        alignItems: "center",
        width: "100%",
    };

    const passwordToggleStyle: React.CSSProperties = {
        position: "absolute",
        right: "0.75rem",
        top: "50%",
        transform: "translateY(-50%)",
        border: "none",
        background: "transparent",
        padding: "0.25rem",
        cursor: "pointer",
        color: "#4f677a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    };

    const renderPasswordEye = (isVisible: boolean) => {
        if (isVisible) {
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 3L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M10.6 10.6C10.2 11 10 11.5 10 12C10 13.1 10.9 14 12 14C12.5 14 13 13.8 13.4 13.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M9.4 5.1C10.2 4.8 11.1 4.6 12 4.6C16.5 4.6 20 9 21 12C20.5 13.6 19.5 15.1 18.2 16.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M14.1 18.7C13.4 18.9 12.7 19 12 19C7.5 19 4 14.6 3 12C3.6 10.3 4.7 8.7 6.2 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            );
        }

        return (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M1.5 12C3.3 8.4 7.2 5.5 12 5.5C16.8 5.5 20.7 8.4 22.5 12C20.7 15.6 16.8 18.5 12 18.5C7.2 18.5 3.3 15.6 1.5 12Z" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
            </svg>
        );
    };

    const primaryBtnStyle: React.CSSProperties = {
        backgroundColor: isLoading ? "#4f677a" : "#0056b3",
        color: "#fff",
        padding: "1rem",
        borderRadius: "0.75rem",
        border: "none",
        fontSize: "1rem",
        fontWeight: 700,
        cursor: isLoading ? "not-allowed" : "pointer",
        transition: "all 0.2s ease",
        marginTop: "1rem",
        boxShadow: "0 10px 15px -3px rgba(0, 86, 179, 0.2)",
    };

    const secondaryLinksStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        alignItems: "center",
        fontSize: "0.9rem",
        marginTop: "0.5rem",
    };

    const linkStyle: React.CSSProperties = {
        color: "#0056b3",
        cursor: "pointer",
        fontWeight: 600,
        textDecoration: "none",
        border: "none",
        background: "none",
        padding: 0,
    };

    const renderSignIn = () => (
        <form onSubmit={handleSignIn} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
                <HillsCareLogo />
            </div>
            <h2 style={titleStyle}>Welcome Back</h2>
            {message && <div style={alertStyle}>{message.text}</div>}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Email Address</label>
                    <input
                        type="email"
                        placeholder="dr.smith@hospital.com"
                        style={inputStyle}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Password</label>
                    <div style={passwordFieldStyle}>
                        <input
                            type={showSignInPassword ? "text" : "password"}
                            placeholder="Enter password"
                            style={passwordInputStyle}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowSignInPassword((prev) => !prev)}
                            style={passwordToggleStyle}
                            aria-label={showSignInPassword ? "Hide password" : "Show password"}
                        >
                            {renderPasswordEye(showSignInPassword)}
                        </button>
                    </div>
                </div>
                <button
                    type="submit"
                    style={primaryBtnStyle}
                    disabled={isLoading}
                >
                    {isLoading ? "Signing In..." : "Sign In"}
                </button>
            </div>
            <div style={secondaryLinksStyle}>
                <button type="button" style={linkStyle} onClick={() => setView("forgot-password")}>
                    Forgot Password?
                </button>
                <div style={{ color: "#4f677a" }}>
                    Don&apos;t have an account?{" "}
                    <button type="button" style={linkStyle} onClick={() => setView("signup")}>
                        Create Account
                    </button>
                </div>
            </div>
        </form>
    );

    const renderSignUp = () => (
        <form onSubmit={handleSignUp} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
                <HillsCareLogo />
            </div>
            <h2 style={titleStyle}>Create Account</h2>
            {message && <div style={alertStyle}>{message.text}</div>}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Email Address</label>
                    <input
                        type="email"
                        placeholder="smith.j@medicalhub.com"
                        style={inputStyle}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div style={inputGroupStyle}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <label style={labelStyle}>Create Password</label>
                        {password && (
                            <span style={{
                                fontSize: "0.75rem",
                                color: (() => {
                                    const score = getPasswordStrength(password).score;
                                    if (score <= 1) return "#e53e3e"; // Red
                                    if (score === 2) return "#dd6b20"; // Orange
                                    if (score === 3) return "#38a169"; // Green
                                    return "#3182ce"; // Blue (Strongest)
                                })()
                            }}>
                                Strength: <b>{getPasswordStrength(password).label}</b>
                            </span>
                        )}
                    </div>
                    <div style={passwordFieldStyle}>
                        <input
                            type={showSignUpPassword ? "text" : "password"}
                            placeholder="Create a password"
                            style={passwordInputStyle}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowSignUpPassword((prev) => !prev)}
                            style={passwordToggleStyle}
                            aria-label={showSignUpPassword ? "Hide password" : "Show password"}
                        >
                            {renderPasswordEye(showSignUpPassword)}
                        </button>
                    </div>
                </div>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Confirm Password</label>
                    <div style={passwordFieldStyle}>
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm password"
                            style={passwordInputStyle}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            style={passwordToggleStyle}
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                        >
                            {renderPasswordEye(showConfirmPassword)}
                        </button>
                    </div>
                </div>
                <button
                    type="submit"
                    style={primaryBtnStyle}
                    disabled={isLoading}
                >
                    {isLoading ? "Creating Account..." : "Get Started"}
                </button>
            </div>
            <div style={secondaryLinksStyle}>
                <div style={{ color: "#4f677a" }}>
                    Already have an account?{" "}
                    <button type="button" style={linkStyle} onClick={() => setView("signin")}>
                        Sign In
                    </button>
                </div>
            </div>
        </form>
    );

    const renderForgotPassword = () => (
        <form onSubmit={handlePasswordReset} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
                <HillsCareLogo />
            </div>
            <h2 style={titleStyle}>Reset Password</h2>
            {message && <div style={alertStyle}>{message.text}</div>}
            <p style={{ textAlign: "center", color: "#4f677a", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Enter your registered email and we&apos;ll send you a link to reset your password.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Email Address</label>
                    <input
                        type="email"
                        placeholder="dr.smith@hospital.com"
                        style={inputStyle}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    style={primaryBtnStyle}
                    disabled={isLoading}
                >
                    {isLoading ? "Sending..." : "Send Reset Link"}
                </button>
            </div>
            <div style={secondaryLinksStyle}>
                <button type="button" style={linkStyle} onClick={() => setView("signin")}>
                    Back to Sign In
                </button>
            </div>
        </form>
    );

    return (
        <div style={overlayStyle} onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div style={modalStyle}>
                <button style={closeBtnStyle} onClick={onClose} aria-label="Close modal">
                    ✕
                </button>

                {view === "signin" && renderSignIn()}
                {view === "signup" && renderSignUp()}
                {view === "forgot-password" && renderForgotPassword()}
            </div>

            <style jsx>{`
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
}
