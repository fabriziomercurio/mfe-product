'use client'
import { useEffect, useState } from "react";
import { storeProduct } from "../api/ProductApi";
import { Product } from "../types/Product";

export function UseStoreProduct() { 

    const [product,setProduct] = useState<Product>({name:"",description:"",price:"",keywords:[]}); 
    const [description,setDescription] = useState<string>("")

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {        
        let {name, value} = e.target;  

        setProduct(prev => ({ 
            ...prev, 
            [name]: value 
        })); 

        if(name === 'description') 
        {
            setDescription(value); 
        }
    } 

    const handleKeywordsChange = (newKeywords: string[]) => { 
        console.log('keywords => ', newKeywords)
        setProduct(prev => ({
            ...prev,
            keywords: newKeywords
        }));
    };

    useEffect(() => {
        console.log("print product", product);
    }, [product]) 

    const submit = async (e:any) => { 
        e.preventDefault(); 
        console.log('submit press', product) 
        const res = new FormData; 
        res.append("name",product.name); 
        res.append("price",product.price); 
        res.append("description",product.description);  
        res.append("keywords",JSON.stringify(product.keywords))

        try {
            const data = await storeProduct(res);
            console.log("Server Response: ", data) 
        } catch (error) {
            console.log("Error: ", error); 
        }
    }

    return {submit, handleInputChange, description, handleKeywordsChange}
}