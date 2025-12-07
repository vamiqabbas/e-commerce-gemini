"use client";

import { createProduct } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./admin.module.css";
import Button from "@/components/ui/Button";

export default function AdminPage() {
    const router = useRouter();
    const [isClient, setIsClient] = useState(false);

    // Form State
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState(""); // URL
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const role = localStorage.getItem("role");
        if (role !== "Seller") {
            router.push("/login");
        }
    }, [router]);

    if (!isClient) return null;

    const generateImage = async () => {
        if (!name || !category) {
            alert("Please enter a Name and Category first.");
            return;
        }

        setIsGenerating(true);
        // Pollinations.ai simple URL structure
        const prompt = encodeURIComponent(`high quality professional product photo of ${category} ${name} ${description}, studio lighting, 4k`);
        const url = `https://image.pollinations.ai/prompt/${prompt}`;

        // Simulate delay for effect + updating state
        setTimeout(() => {
            setImage(url);
            setIsGenerating(false);
        }, 1500);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
            return;
        }

        try {
            await createProduct({
                name,
                description,
                price: parseFloat(price),
                stockQuantity: parseInt(stock),
                imageUrl: image || "", // Allow empty if user skips
                category
            }, token);

            alert("Product listed successfully!");
            // Reset
            setName("");
            setDescription("");
            setPrice("");
            setStock("");
            setCategory("");
            setImage("");
        } catch (err) {
            alert("Failed to create product");
        }
    };

    return (
        <div className="container">
            <h1 className={styles.title}>Seller Dashboard</h1>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <h2>Add New Product</h2>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.group}>
                            <label>Product Name</label>
                            <input value={name} onChange={e => setName(e.target.value)} required className={styles.input} />
                        </div>

                        <div className={styles.group}>
                            <label>Category</label>
                            <input value={category} onChange={e => setCategory(e.target.value)} required className={styles.input} />
                        </div>

                        <div className={styles.group}>
                            <label>Product Image</label>
                            <div className={styles.imageConfig}>
                                <input
                                    value={image}
                                    onChange={e => setImage(e.target.value)}
                                    placeholder="Enter URL or Generate"
                                    className={styles.input}
                                />
                                <Button
                                    type="button"
                                    onClick={generateImage}
                                    isLoading={isGenerating}
                                    variant="secondary"
                                    size="sm"
                                >
                                    ✨ Auto-Generate
                                </Button>
                            </div>
                            {image && (
                                <div className={styles.preview}>
                                    <img src={image} alt="Preview" />
                                </div>
                            )}
                        </div>

                        <div className={styles.row}>
                            <div className={styles.group}>
                                <label>Price ($)</label>
                                <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required className={styles.input} />
                            </div>
                            <div className={styles.group}>
                                <label>Stock</label>
                                <input type="number" value={stock} onChange={e => setStock(e.target.value)} required className={styles.input} />
                            </div>
                        </div>

                        <div className={styles.group}>
                            <label>Description</label>
                            <textarea value={description} onChange={e => setDescription(e.target.value)} required className={styles.textarea} rows={4} />
                        </div>

                        <Button type="submit" size="lg">List Product</Button>
                    </form>
                </div>

                <div className={styles.card}>
                    <h2>Your Analytics</h2>
                    <div className={styles.stats}>
                        <div className={styles.statBox}>
                            <h3>Total Sales</h3>
                            <p>$0.00</p>
                        </div>
                        <div className={styles.statBox}>
                            <h3>Active Listings</h3>
                            <p>--</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
