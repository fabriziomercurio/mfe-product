'use client'
import { useTopPopup } from "../../hooks/useTopPopup";
import AddProduct from "../components/AddProduct";
import { UseStoreProduct } from "../hooks/useStoreProduct";

const AddProductPage = () => { 
     const {submit, handleInputChange, description} = UseStoreProduct(); 
     const {topPopup,isOpen, setIsOpen} = useTopPopup(); 
     
     return(<>
      {<AddProduct submit={submit} handleInputChange={handleInputChange} 
      description={description} handleTopPopup={topPopup} 
      isOpen={isOpen} setIsOpen={setIsOpen} />}
      </>)
}

export default AddProductPage; 