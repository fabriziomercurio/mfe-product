import Link from "next/link";
import { ProductProps } from "../interfaces/ProductProps";

export default function Products({ products, fetchProducts }: ProductProps & { fetchProducts: () => void }) {
    
    if (!products || products.length === 0) {
        return <p>Refresh...</p>;
    }
    
    return (
      <>
        {products && products.map((product: any, index:number) => {     
          return (
            <div key={product.id}>
              <h3>{product.name}</h3> 
              <Link href={`/features/products/components/${product.id}`}
              className="bg-blue-500 text-white px-3 py-1 rounded inline-block mt-2"
              >Update</Link>
            </div>
          );
        })}
        <button onClick={fetchProducts} 
        className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold m-6 py-2 px-4 rounded">
        Refresh</button>
      </>
    );
}