"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import styles from "./cart.module.css";

export default function CartPage() {
    const { items, removeFromCart, cartTotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <main className={`container ${styles.emptyContainer}`}>
                <h1>Your Cart is Empty</h1>
                <p>Looks like you haven't added anything yet.</p>
                <Link href="/shop" className="btn btn-primary">
                    Start Shopping
                </Link>
            </main>
        );
    }

    return (
        <main className="container">
            <h1 className={styles.title}>Shopping Cart</h1>

            <div className={styles.grid}>
                <div className={styles.cartItems}>
                    {items.map((item) => (
                        <div key={item.id} className={styles.item}>
                            <div className={styles.itemImage}>
                                {/* Placeholder */}
                            </div>
                            <div className={styles.itemDetails}>
                                <h3>{item.name}</h3>
                                <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                                <p className={styles.itemQuantity}>Qty: {item.quantity}</p>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className={styles.removeBtn}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button onClick={clearCart} className={styles.clearBtn}>Clear Cart</button>
                </div>

                <div className={styles.summary}>
                    <h2>Order Summary</h2>
                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <hr />
                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <Link href="/checkout" className={`btn btn-primary ${styles.checkoutBtn}`}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </main>
    );
}
