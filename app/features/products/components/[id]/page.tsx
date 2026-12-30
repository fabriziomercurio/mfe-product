'use client'
import { Suspense } from "react";
import ProductDetail from "../../components/ProductDetail"
import { UseGetProduct } from "../../hooks/useGetProduct"
import { UseUpdateProduct } from "../../hooks/useUpdateProduct";
import { UseStoreProduct } from "../../hooks/useStoreProduct";
import { useTopPopup } from "@/app/features/hooks/useTopPopup";
import { UseDescriptionProductAIMethod } from "../../hooks/useDescriptionProductAIMethod";
import { UseAddTagInput } from "@/app/features/hooks/useAddTagInput";

const EditProductPage = () => {

    const {product: fetchedProduct} = UseGetProduct(); 
    const { name, description } = UseStoreProduct();
    const { topPopup, isOpen, setIsOpen } = useTopPopup();
    
    const { tags, setTags } = UseAddTagInput();
    
    const { descriptionAI, generateDescriptionAIMethod } = UseDescriptionProductAIMethod()

    const {
        product,
        submit,
        handleInputChange,
        descriptionAIPassed,
    } = UseUpdateProduct(fetchedProduct);

    return(<>
        <Suspense fallback={<p>Loading...</p>}>
          <ProductDetail product={product} submit={submit} handleInputChange={handleInputChange} 
          handleTopPopup={topPopup} 
            isOpen={isOpen} setIsOpen={setIsOpen} 


        generateDescriptionAIMethod={generateDescriptionAIMethod} 
        descriptionAI={descriptionAI} 
        descriptionAIPassed={descriptionAIPassed}        
        tags={tags} 
        setTags={setTags}
        name={name} 

        


          /> 
        </Suspense>
    </>)
}

export default function Page(props:any) {
    return (
        <Suspense fallback={<div>Caricamento...</div>}>
          <EditProductPage />
        </Suspense>
    );
}

