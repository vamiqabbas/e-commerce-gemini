export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stockQuantity: number;
    imageUrl: string;
    category: string;
    sellerName: string;
}

export interface User {
    username: string;
    token: string;
    role: string;
}

const API_URL = "http://localhost:5038/api";

export async function getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_URL}/products`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }
    return res.json();
}

export async function getProduct(id: string): Promise<Product> {
    const res = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch product');
    }
    return res.json();
}

export async function createProduct(product: Omit<Product, 'id' | 'sellerName'>, token: string): Promise<Product> {
    const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
    });

    if (!res.ok) {
        throw new Error('Failed to create product');
    }
    return res.json();
}
