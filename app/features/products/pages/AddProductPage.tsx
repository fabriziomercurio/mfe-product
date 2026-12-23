'use client'
import { useTopPopup } from "../../hooks/useTopPopup";
import AddProduct from "../components/AddProduct";
import { UseStoreProduct } from "../hooks/useStoreProduct";

const AddProductPage = () => { 
     const {submit, handleInputChange, description, name, handleKeywordsChange, generateAI, 
      descriptionGenerateAI, descriptionAIPassed} = UseStoreProduct(); 
     const {topPopup,isOpen, setIsOpen} = useTopPopup(); 
     
     return(<>
      {<AddProduct submit={submit} handleInputChange={handleInputChange} 
      description={description} name={name} handleTopPopup={topPopup} 
      isOpen={isOpen} setIsOpen={setIsOpen} handleKeywordsChange={handleKeywordsChange} generateAI={generateAI} 
      descriptionGenerateAI={descriptionGenerateAI} descriptionAIPassed={descriptionAIPassed}
      />}
      </>)
}

export default AddProductPage; 