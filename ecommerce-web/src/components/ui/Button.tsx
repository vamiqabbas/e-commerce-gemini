"use client";

import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
}

export default function Button({
    children,
    variant = "primary",
    size = "md",
    isLoading = false,
    className = "",
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={`
            ${styles.btn} 
            ${styles[variant]} 
            ${styles[size]} 
            ${isLoading ? styles.loading : ''} 
            ${className}
        `}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? <span className={styles.spinner}></span> : children}
        </button>
    );
}
