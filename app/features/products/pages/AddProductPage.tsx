'use client'
import AddProduct from "../components/AddProduct";
import { UseStoreProduct } from "../hooks/useStoreProduct";

const AddProductPage = () => { 
     const {submit, handleInputChange} = UseStoreProduct(); 
     return(<>
      {<AddProduct submit={submit} handleInputChange={handleInputChange} />}
     </>)
}

export default AddProductPage; 