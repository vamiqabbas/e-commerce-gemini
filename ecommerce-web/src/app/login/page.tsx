"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isRegister, setIsRegister] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const endpoint = isRegister ? "http://localhost:5038/api/Auth/register" : "http://localhost:5038/api/Auth/login";

        // Quick and dirty manual fetch for now, we'll move to api.ts later if needed
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    isRegister
                        // Register payload
                        ? { username: email.split('@')[0], email, password, role: "Seller" } // Defaulting to Seller for demo convenience
                        // Login payload
                        : { email, password }
                ),
            });

            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg || "Authentication failed");
            }

            const data = await res.json();

            // Save token to localStorage
            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.username);
                localStorage.setItem("role", data.role);

                if (data.role === "Seller") {
                    router.push("/admin");
                } else {
                    router.push("/");
                }
            } else if (isRegister) {
                // After register, switch to login or auto-login. 
                // For now, let's just say "Registered! Please login."
                setIsRegister(false);
                alert("Registered successfully! Please login.");
            }

        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <main className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>{isRegister ? "Join LuxeApparel" : "Welcome Back"}</h1>
                {error && <div className={styles.error}>{error}</div>}

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.group}>
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.group}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className={styles.input}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        {isRegister ? "Create Account" : "Login"}
                    </button>
                </form>

                <p className={styles.footer}>
                    {isRegister ? "Already have an account?" : "New to LuxeApparel?"}{" "}
                    <button onClick={() => setIsRegister(!isRegister)} className={styles.link}>
                        {isRegister ? "Login" : "Register"}
                    </button>
                </p>
            </div>
        </main>
    );
}
