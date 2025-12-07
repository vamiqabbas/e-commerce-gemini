import { getProducts } from "@/lib/api";
import Link from "next/link";
import styles from "./shop.module.css";
import ProductGrid from "@/components/ProductGrid";

export default async function ShopPage() {
    const products = await getProducts().catch(() => []);

    return (
        <main className="container">
            <header className={styles.header}>
                <h1 className={styles.title}>All Collections</h1>
                <p className={styles.subtitle}>Browse our latest arrivals</p>
            </header>

            {products.length === 0 ? (
                <div className={styles.empty}>
                    <p>No products found. Check back later!</p>
                </div>
            ) : (
                <ProductGrid products={products} />
            )}
        </main>
    );
}
