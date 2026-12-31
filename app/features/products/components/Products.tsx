import Link from "next/link";
import { ProductProps } from "../interfaces/ProductProps";
import { useEffect, useState } from "react";

export default function Products({ products, fetchProducts }: ProductProps & { fetchProducts: () => void }) {
    
    const [query, setQuery] = useState(""); 
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    async function handleSearch() {
        if (!query.trim()) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch(
                `http://localhost:8000/api/product-search-ai/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        query: query
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Errore durante la ricerca");
            }

            const data = await response.json();
            console.log("result ai", data);
            setResult(data);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    
    // Se l'AI ha restituito dei prodotti filtrati, usiamo quelli; altrimenti usiamo la lista normale dei props
    const displayedProducts = (result && result.products) ? result.products : products;

    return (
      <> 
        <div className="flex gap-2 mb-6">
            <input 
                type="text" 
                value={query} 
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                }}
                placeholder="Es. Trova prodotti sotto i 100€..."
                className="border rounded-lg px-4 py-3 flex-1"
            />
            <button
                onClick={handleSearch}
                disabled={loading}
                className="bg-black text-white rounded-lg px-6 py-3"
            >
                {loading ? "Ricerca..." : "Cerca"}
            </button>
        </div>

        {/* Risposta testuale dell'AI */}
        {result && (
            <div className="mb-6 p-4 bg-gray-50 border rounded-lg space-y-2">
                <p className="font-medium text-gray-800">{result.answer}</p>
                {result.tool_used && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded inline-block font-semibold">
                        Function Calling eseguito
                    </span>
                )}
            </div>
        )}

        {/* Lista dei prodotti (filtrati dall'AI o lista completa) */}
        <div className="grid gap-4">
            {(!displayedProducts || displayedProducts.length === 0) ? (
                <p>Nessun prodotto trovato.</p>
            ) : (
                displayedProducts.map((product: any, index: number) => {     
                  return (
                    <div key={product.id || index} className="border rounded-lg p-4 shadow-sm">
                        {product.id}
                      <h3 className="font-semibold text-lg">{product.name}</h3> 
                      {product.description && (
                          <p className="text-gray-500 text-sm mt-1">{product.description}</p>
                      )}
                      <p className="font-bold text-md mt-2">{product.price} €</p> 
                      
                      {/* Mostriamo il link update solo se il prodotto ha un ID valido */}
                      {product.id && (
                          <Link 
                              href={`/features/products/components/${product.id}`}
                              className="border-1 border-solid hover:bg-gray-100 text-black px-3 py-1 rounded inline-block mt-3 text-sm"
                          >
                              Update
                          </Link>
                      )}
                    </div>
                  );
                })
            )}
        </div>

        <button 
            onClick={() => {
                setResult(null); // Pulisce i filtri dell'AI
                setQuery("");    // Pulisce la barra di ricerca
                fetchProducts(); // Ricarica la lista originale
            }} 
            className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold my-6 py-2 px-4 rounded"
        >
            Refresh / Mostra Tutti
        </button>
      </>
    );
}