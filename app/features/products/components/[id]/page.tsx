'use client'
import { Suspense } from "react";
import ProductDetail from "../../components/ProductDetail"
import { UseGetProduct } from "../../hooks/useGetProduct"
import { UseUpdateProduct } from "../../hooks/useUpdateProduct";

const EditProductPage = () => {

    const {product: fetchedProduct} = UseGetProduct(); 
    // const {submit, handleInputChange} = UseUpdateProduct(); 
    const {
        product,
        submit,
        handleInputChange
    } = UseUpdateProduct(fetchedProduct);

    return(<>
        <Suspense fallback={<p>Loading...</p>}>
          <ProductDetail product={product} submit={submit} handleInputChange={handleInputChange}/> 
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

