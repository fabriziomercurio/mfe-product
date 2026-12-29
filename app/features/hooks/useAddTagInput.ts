import { useState } from "react";

export function UseAddTagInput() {

   const [tags, settingTags] = useState<string[]>(["Modern", "Slim"]); 

    const setTags = (newKeywords: string[]) => { 
        if (newKeywords.length > 3) { 
            alert("You have exceeded the maximum number of keywords")
            return 
        }
        settingTags(newKeywords);
    }; 

   return {tags,setTags}
} 