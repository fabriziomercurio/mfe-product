import { useEffect, useState } from "react";
import { Product } from "../types/Product";
import { updateProduct } from "../api/ProductApi";
import { useParams } from "next/navigation";

// export function UseUpdateProduct() { 
export function UseUpdateProduct(initialProduct?: Product) {

    const [product,setProduct] = useState<Product>({name:"",description:"",price:""}); 
    const [isOpen,setIsOpen] = useState<boolean>(true); 

    const params = useParams();
    const numericId = Number(params.id);  

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {        
        let {name, value} = e.target;  

        setProduct(prev => ({ 
            ...prev, 
            [name]: value 
        }));        

        console.log("handleInputChange", value) 

        if (name === 'description') { 
            console.log('sono qui', value)
            setProduct(prev => ({ 
            ...prev, 
            [name]: value 
        })); 
        }
    }  

    const descriptionAIPassed = (descr: string) => {
        setProduct(prev => ({
            ...prev,
            description: descr
        }));
    };

    useEffect(() => {
        if (initialProduct) {
            setProduct(initialProduct);
        }
    }, [initialProduct]);


    const submit = async (e:any) => { 
       e.preventDefault(); 
       console.log("sono qui ")
       setIsOpen(false);
       console.log('submit press', product) 
       const res = new FormData; 
       res.append("name",product.name);       
       res.append("description",product.description ?? ''); 
       res.append("price",product.price ?? '');  
    
          try {
              const data = await updateProduct(numericId,res);
              console.log("Server Response: ", data) 
          } catch (error) {
              console.log("Error: ", error); 
          }
        }

    return {submit, handleInputChange, product, descriptionAIPassed}
}