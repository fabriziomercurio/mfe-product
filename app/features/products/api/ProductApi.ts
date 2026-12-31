export async function storeProduct(payload:FormData)
{
   payload.forEach((value, key) => {
        console.log(`${key}: ${value}`);
    });  

    const response = await fetch(`http://localhost:8000/api/product/store/`,{
        method: "POST", 
        body: payload
    }); 

    const data = await response.json().catch(() => null); 

    if (!response.ok) {
        throw new Error( 
            data?.message || `HTTP ${response.status} - Error fetching products`
        );
    }

    return data;
}

export async function getProducts() 
{
    const response = await fetch(`http://localhost:8000/api/products/`,{
            method: "GET",
            cache: "no-store",
        }); 
    
    const data = await response.json().catch(() => null); 

    if (!response.ok) {
        throw new Error( 
            data?.message || `HTTP ${response.status} - Error fetching products`
        );
    }

    return data;
} 

export async function getProduct(id:number) 
{   
    const response = await fetch(`http://localhost:8000/api/product-edit/${id}/`, {
        method: "GET"
    });  

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
            errorData?.error || `HTTP ${response.status} - Error fetching products`
        );
    }

    return response.json();
} 

export async function updateProduct(id:number,payload:FormData) 
{   
    if (payload instanceof FormData) {
        console.log("--- Stampo i dati del FormData ---");
        for (const [key, value] of payload.entries()) {
            console.log(`${key}:`, value);
        }
    }
    
    const response = await fetch(`http://localhost:8000/api/product-update/${id}/`,{
        method: "PUT",
        body: payload
    });

    const data = await response.json().catch(() => null); 

    if (!response.ok) {     

        throw new Error( 
            data?.message || `HTTP ${response.status} - Error fetching products`
        );
    }

    return data; 
} 



export async function generateDescriptionAI(payload:FormData)
{
    if (payload instanceof FormData) {
        console.log("--- Stampo i dati del FormData ---");
        for (const [key, value] of payload.entries()) {
            console.log(`${key}:`, value);
        }
    }
    
    const response = await fetch(`http://localhost:8000/api/product-description-generate-ai/`,{
        method: "POST", 
        body: payload
    }); 

    const data = await response.json().catch(() => null); 
    console.log("DESCRIZIONE RICEVUTA:", data.message);

    if (!response.ok) {
        throw new Error( 
            data?.message || `HTTP ${response.status} - Error fetching products`
        );
    }

    return data;
}