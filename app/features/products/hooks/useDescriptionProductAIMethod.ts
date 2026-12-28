import { useState } from "react";
import { generateDescriptionAI } from "../api/ProductApi"; 
import { Product } from "../types/Product";

export function UseDescriptionProductAIMethod() {

    const [descriptionAI, setDescriptionGenerateAI] = useState<string>(""); 

    const generateDescriptionAIMethod = async (product: Product) => {
        
        const res = new FormData;
        
        res.append("name",product.name) 
        res.append("keywords",JSON.stringify(product.keywords)) 
        try {
            const data = await generateDescriptionAI(res);           
            console.log("Server Response with ai: ", data?.message)  
            setDescriptionGenerateAI(data?.message)
            return { message: "Description generated with success!" };
        } catch (error) {
            console.log("Error: ", error); 
        }
    } 

    return{ descriptionAI, generateDescriptionAIMethod }
}