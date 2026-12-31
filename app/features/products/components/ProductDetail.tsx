import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AddTopOpen from "../../components/AddTopOpen";
import { Product } from "../types/Product";
import { Button } from "@base-ui/react";


export default function ProductDetail({product,submit,handleInputChange,handleTopPopup,isOpen,setIsOpen,
     generateDescriptionAIMethod, descriptionAI, descriptionAIPassed, tags , setTags, name
}: {product: Product;
    submit?: (e: React.FormEvent<HTMLFormElement>) => void;
    handleInputChange?: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    handleTopPopup: React.MouseEventHandler<HTMLButtonElement>;  
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    generateDescriptionAIMethod: (product: { name: string; keywords: string[]; }) => Promise<{ message: string } | undefined>;
    descriptionAI: string;
    descriptionAIPassed: (description: string) => void; 
    tags: any;
    setTags: any;
    name:string; 
}) { 
    if(name) 
    {
        console.log(name)
    }
    if (!product) {
        return (
            <div className="flex items-center justify-center p-8 text-sm text-slate-500">
                Caricamento in corso...
            </div>
        );
    } 

    return (<> 
     
 <AddTopOpen  
    isOpen={isOpen} 
    setIsOpen={setIsOpen}
    generateDescriptionAIMethod={generateDescriptionAIMethod} 
    descriptionAI={descriptionAI} 
    descriptionAIPassed={descriptionAIPassed}  
    tags={tags} 
    setTags={setTags}
    name={name}
/>
        
        <form onSubmit={(e) => {
            if (submit) submit(e); // Esegue il salvataggio
            setIsOpen(false);      // Chiude la tendina
        }}
            className="max-w-xl mx-auto p-6 bg-white rounded-xl border border-slate-200 shadow-sm space-y-6"
        >
            {/* Intestazione */}
            <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold tracking-wider text-indigo-600 uppercase">
                    Modifica Prodotto
                </span> 

                <div className="grid grid-cols-3 gap-4">
                          <button type="button" disabled={(product.description === "" && product.name !== "") ? false : true} onClick={handleTopPopup} className="bg-white text-black border 
                          border-black hover:bg-neutral-100 dark:bg-neutral-900 dark:text-white dark:border-white 
                          dark:hover:bg-neutral-800 font-bold py-2 px-4 rounded transition-colors disabled:opacity-50 
                          disabled:cursor-not-allowed shadow-sm">
                              Description AI 
                          </button>
                      </div>
                <input 
                    type="text" 
                    onChange={handleInputChange}
                    value={product.name} 
                    name="name"
                    className="w-full mt-1 text-2xl font-bold tracking-tight text-slate-900 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-indigo-600 focus:outline-none transition-colors py-1"
                    placeholder="Nome del prodotto" 
                    min={5}
                    required
                />
            </div>

            {/* Descrizione con Scroll / Area di Testo Editabile */}
            <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Descrizione</label>
                <div className="max-h-36 overflow-y-auto pr-1">
                    <textarea 
                       
                        rows={4} 
                        onChange={handleInputChange}  
                        value={product.description || ""}
                        name="description"
                        className="w-full text-sm text-slate-600 bg-slate-50/50 border border-slate-200 rounded-md p-3 focus:bg-white focus:border-indigo-600 focus:outline-none transition-all leading-relaxed resize-none"
                        placeholder="Inserisci una descrizione..."
                    />
                </div>
            </div>

            {/* Prezzo e Azioni */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="space-y-1">
                    <label className="text-xs text-slate-400 block">Prezzo (€)</label>
                    <input 
                        type="number" 
                        step="0.01" 
                         onChange={handleInputChange}  
                         value={product.price || ""}
                         name="price"
                       
                        className="w-32 text-lg font-semibold text-slate-900 bg-slate-50/50 border border-slate-200 rounded-md px-3 py-1.5 focus:bg-white focus:border-indigo-600 focus:outline-none transition-all"
                        required
                    />
                </div> 

                

                <div className="flex gap-3">
                    <button 
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 h-9 px-4 py-2 shadow-sm"
                    >
                        Annulla
                    </button>
                   

         <div className="flex gap-3">
    <button 
        type="submit"
        onClick={() => setTimeout(() => {
            window.history.back();
        }, 500)} // Salva e chiude la tendina
        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-slate-900 text-white hover:bg-slate-800 h-9 px-4 py-2 shadow-sm"
    >
        Salva Modifiche
    </button>
</div>


                </div>
            </div>
        </form> 


</>

    );
}
