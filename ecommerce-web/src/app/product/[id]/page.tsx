import { getProduct } from "@/lib/api";
import Link from "next/link";
import styles from "./product.module.css";
import AddToCartBtn from "@/components/AddToCartBtn";

// Fix for Next.js 15 breaking change: params is now a Promise
type Props = {
    params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: Props) {
    const { id } = await params;
    const product = await getProduct(id).catch(() => null);

    if (!product) {
        return (
            <div className="container">
                <h1>Product not found</h1>
                <Link href="/shop" className="btn btn-primary">Back to Shop</Link>
            </div>
        );
    }

    return (
        <main className={`container ${styles.main}`}>
            <div className={styles.grid}>
                <div className={styles.imageSection}>
                    {/* Placeholder for Product Image */}
                    <div className={styles.imagePlaceholder}>
                        {product.category}
                    </div>
                </div>

                <div className={styles.details}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>{product.name}</h1>
                        <p className={styles.price}>${product.price.toFixed(2)}</p>
                    </div>

                    <p className={styles.description}>{product.description}</p>

                    <div className={styles.meta}>
                        <p><strong>Seller:</strong> {product.sellerName}</p>
                        <p><strong>Stock:</strong> {product.stockQuantity > 0 ? `${product.stockQuantity} available` : 'Out of Stock'}</p>
                    </div>

                    <div className={styles.actions}>
                        <AddToCartBtn product={product} />
                    </div>
                </div>
            </div>
        </main>
    );
}
