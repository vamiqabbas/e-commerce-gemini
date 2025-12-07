"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/api";

export default function AddToCartBtn({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
            disabled={product.stockQuantity === 0}
        >
            {product.stockQuantity > 0 ? 'Add to Cart' : 'Sold Out'}
        </button>
    );
}
