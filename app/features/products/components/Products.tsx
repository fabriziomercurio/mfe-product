import { ProductProps } from "../interfaces/ProductProps";

export default function Products({ products, fetchProducts }: ProductProps & { fetchProducts: () => void }) {
    
    if (!products || products.length === 0) {
        return <p>Nessun prodotto disponibile.</p>;
    }
    
    return (
      <>
        {products && products.map((product: any, index:number) => {     
          return (
            <div key={index}>
              <h3>{product.name}</h3>
            </div>
          );
        })}
        <button onClick={fetchProducts} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Aggiorna</button>
      </>
    );
}