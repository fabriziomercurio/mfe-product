import { useState } from "react";

export function UseAddTagInput() {

   const [tags, settingTags] = useState<string[]>(["Modern", "Slim"]); 

    


    const setTags = (newKeywords: string[]) => { 
        settingTags(newKeywords);
    }; 

   return {tags,setTags}
} 