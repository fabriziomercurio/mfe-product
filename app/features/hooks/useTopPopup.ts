import React, { useState } from "react";

export function useTopPopup()
{
    const [isOpen,setIsOpen] = useState<boolean>(false); 

    const topPopup = (e:React.MouseEvent) => { 
        e.preventDefault(); 
        setIsOpen(true); 
        console.log(isOpen) 
    } 

    return {topPopup,isOpen,setIsOpen}
}

