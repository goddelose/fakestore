import { Product } from "../types/product";

export const API_URL = "https://api.escuelajs.co/api/v1";
export const revalidate = 60;

// [API POLISH] get all products, error handling lebih baik
export const getAllProducts = async (): Promise<Product[]> => {
    try {
        const response = await fetch(`${API_URL}/products?offset=0&limit=20`);
        if (!response.ok) {
            console.error("[API] Failed to fetch products: ", response.status);
            return [];
        }
        const data = await response.json();    
        return data;
    } catch (error) {
        console.error("[API] Failed to fetch products", error);
        return [];
    }
};

// [API POLISH] get product by id, error handling lebih baik
export const getProductById = async (id: string): Promise<Product | null> => {
    try {
        const response = await fetch(`${API_URL}/products/${id}`, {
            cache: "no-store",
        });
        if (!response.ok) {
            console.error(`[API] Failed to fetch product ${id}: `, response.status);
            return null;
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`[API] Failed to fetch product ${id}`, error);
        return null;
    }
};