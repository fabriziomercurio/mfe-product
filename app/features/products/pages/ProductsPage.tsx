'use client'
import Products from "../components/Products"
import { useGetProducts } from "../hooks/useGetProducts"

const ProductsPage = () => { 

    const {products, fetchProducts} = useGetProducts(); 

    return(<>
    <Products products={products} fetchProducts={fetchProducts} />
    </>)
} 

export default ProductsPage