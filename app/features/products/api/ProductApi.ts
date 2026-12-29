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
        method: "GET"
    }); 
    
    const data = await response.json().catch(() => null); 

    if (!response.ok) {
        throw new Error( 
            data?.message || `HTTP ${response.status} - Error fetching products`
        );
    }

    return data;
}

export async function generateDescriptionAI(payload:any)
{
    const response = await fetch(`http://localhost:8000/api/product-description-generate-ai/`,{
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