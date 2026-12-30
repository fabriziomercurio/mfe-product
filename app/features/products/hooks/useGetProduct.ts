'use client'
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "../types/Product";
import { getProduct } from "../api/ProductApi";

export function UseGetProduct() {
    const [product, setProduct] = useState<Product>({name: '',description:'',price:''});  

    const params = useParams();
    const numericId = Number(params.id);  
        // if (!numericId || isNaN(numericId)) return;
    useEffect(() => { 
       async function singleFetchProduct() 
       {
         const response = await getProduct(numericId); 
         setProduct(response)
       } 
       singleFetchProduct() 
    },[numericId])

    return {product}
}