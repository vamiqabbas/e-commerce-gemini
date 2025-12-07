"use client";

import { Product } from "@/lib/api";
import { useState } from "react";
import Link from "next/link";
import styles from "../app/shop/shop.module.css";
import Modal from "./ui/Modal";
import Button from "./ui/Button";
import AddToCartBtn from "./AddToCartBtn";

export default function ProductGrid({ products }: { products: Product[] }) {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    return (
        <>
            <div className={styles.grid}>
                {products.map((product) => (
                    <div key={product.id} className={styles.card}>
                        <div className={styles.imagePlaceholder}>
                            {product.imageUrl ? (
                                <img src={product.imageUrl} alt={product.name} className={styles.productImage} />
                            ) : (
                                <span className={styles.categoryBadge}>{product.category}</span>
                            )}

                            <div className={styles.overlay}>
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setSelectedProduct(product);
                                    }}
                                >
                                    Quick View
                                </Button>
                            </div>
                        </div>
                        <Link href={`/product/${product.id}`} className={styles.cardContent}>
                            <h3 className={styles.productName}>{product.name}</h3>
                            <p className={styles.price}>${product.price.toFixed(2)}</p>
                        </Link>
                    </div>
                ))}
            </div>

            <Modal
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
                title="Product Preview"
            >
                {selectedProduct && (
                    <div className={styles.modalContent}>
                        <div className={styles.modalImage}>
                            {selectedProduct.imageUrl ? (
                                <img src={selectedProduct.imageUrl} alt={selectedProduct.name} />
                            ) : (
                                <div className={styles.modalPlaceholder}>{selectedProduct.category}</div>
                            )}
                        </div>
                        <div className={styles.modalDetails}>
                            <h2>{selectedProduct.name}</h2>
                            <p className={styles.modalPrice}>${selectedProduct.price.toFixed(2)}</p>
                            <p className={styles.modalDesc}>{selectedProduct.description}</p>
                            <div className={styles.modalActions}>
                                <AddToCartBtn product={selectedProduct} />
                                <Link href={`/product/${selectedProduct.id}`} className={styles.viewDetailsLink}>
                                    View Full Details
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
}
