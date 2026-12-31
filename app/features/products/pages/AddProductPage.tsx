'use client'
import { UseAddTagInput } from "../../hooks/useAddTagInput";
import { useTopPopup } from "../../hooks/useTopPopup";
import AddProduct from "../components/AddProduct";
import { UseDescriptionProductAIMethod } from "../hooks/useDescriptionProductAIMethod";
import { UseStoreProduct } from "../hooks/useStoreProduct";

const AddProductPage = () => {

      const { submit, handleInputChange, description, name, descriptionAIPassed } = UseStoreProduct(); 
      
      const { descriptionAI, generateDescriptionAIMethod } = UseDescriptionProductAIMethod();
      const { topPopup, isOpen, setIsOpen } = useTopPopup();

      const { tags, setTags } = UseAddTagInput();

      return (<>
         {<AddProduct submit={submit} 
         handleInputChange={handleInputChange}
            description={description} 
            name={name} 
            handleTopPopup={topPopup}
            isOpen={isOpen} 
            setIsOpen={setIsOpen}
            generateDescriptionAIMethod={generateDescriptionAIMethod}
            descriptionAI={descriptionAI} 
            descriptionAIPassed={descriptionAIPassed}
            tags={tags} 
            setTags={setTags}
         />}
      </>)
}

export default AddProductPage; 