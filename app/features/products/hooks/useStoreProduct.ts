'use client'

import { useEffect, useState } from "react";
import { storeProduct } from "../api/ProductApi";

export function UseStoreProduct() { 

    const [product,setProduct] = useState({name:"",description:"",price:""}); 

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {        
        let {name, value} = e.target;  
        console.log('name: ', name, 'value: ', value); 

        setProduct(prev => ({ 
            ...prev, 
            [name]: value 
        }));
    } 

    useEffect(() => {
        console.log("stampa prodotto", product);
    }, [product])

    const submit = async (e:any) => { 
        e.preventDefault(); 
        console.log('submit press', product) 
        const res = new FormData; 
        res.append("name",product.name); 
        res.append("price",product.price); 
        res.append("description",product.description);  

        try {
            const data = await storeProduct(res);
            console.log("Server Response: ", data)
        } catch (error) {
            console.log("Error: ", error); 
        }
    }

    return {submit, handleInputChange}
}