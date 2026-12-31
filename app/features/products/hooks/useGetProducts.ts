'use client'
import { useEffect, useState } from "react";
import { Product } from "../types/Product";
import { getProducts } from "../api/ProductApi";

export function useGetProducts() {

    const [products,setProducts] = useState<Product[]>([]); 
    
    async function fetchProducts() 
    {
        try {          
           const response = await getProducts(); 
           setProducts(response || []); 
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }
    
    useEffect(() => { 
        console.log()
        fetchProducts();
    }, [fetchProducts]);

    return {products,fetchProducts}
}