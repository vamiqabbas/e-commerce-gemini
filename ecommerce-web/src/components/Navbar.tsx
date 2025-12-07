"use client";

import Link from 'next/link';
import styles from './Navbar.module.css';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
    const { cartCount } = useCart();

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Luxe<span className={styles.highlight}>Apparel</span>
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/shop" className={styles.link}>Shop</Link>
                    <Link href="/cart" className={styles.link}>
                        Cart
                        {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
                    </Link>
                    <Link href="/admin" className={styles.link}>Seller</Link>
                    <Link href="/login" className="btn btn-primary">Login</Link>
                </div>
            </div>
        </nav>
    );
}
