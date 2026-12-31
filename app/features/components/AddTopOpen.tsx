import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import {Trace,TraceCollapsible,TraceCollapsibleContent,TraceCollapsibleTrigger,TraceLine,TraceTitle} from "@/components/ui/trace"
import { AddTagInput } from "./AddTagInput";
import { useState } from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"

const AddTopOpen = (props: AddTopOpenProps) => {

  const [isThinkingOpen, setIsThinkingOpen] = useState(true);
  const [internalLoading, setInternalLoading] = useState(false);
  
  const loading = props.isLoading ?? internalLoading;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => { 

    e.preventDefault();    
    setInternalLoading(true);   
console.log("props __ ", props.tags )
    try {
      
      const aiPromise = props.generateDescriptionAIMethod ? props.generateDescriptionAIMethod({
      name: props.name,
      keywords: props.tags
    }) : Promise.resolve();  
      
      // create delay (es. 1.8 secondi) 
      const minDelay = new Promise((resolve) => setTimeout(resolve, 1800));
      // waiting for both of them to finish
      await Promise.all([aiPromise, minDelay]);
      
    } catch (error) {
      console.error("Errore durante la generazione:", error);
    } finally {
      setInternalLoading(false);
    }
  };

  return ( 
  
    <Sheet open={props.isOpen} onOpenChange={props.setIsOpen}>
      <SheetContent side="top" className="mx-auto max-w-2xl rounded-b-2xl shadow-xl border-b border-x p-6">        
        <SheetHeader className="mb-4">
          <SheetTitle className="text-xl font-semibold tracking-tight">Generazione Descrizione con IA</SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            Aggiungi o modifica le parole chiave per guidare l'intelligenza artificiale nella creazione della descrizione perfetta.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-6">            
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Parole chiave / Tag
            </label>
            <div className="rounded-lg border bg-card p-3 shadow-sm transition-colors focus-within:ring-2 focus-within:ring-ring">
             <AddTagInput       
                value={props.tags} 
                onChange={(newTags:string[]) => { 
                props.setTags(newTags); 
                }}
                placeholder="Premi Invio per aggiungere..." 
              />
            </div>
          </div> 

          {loading && (
            <div className="rounded-lg border bg-muted/40 p-4 transition-all">
              <Trace>
                <TraceCollapsible open={isThinkingOpen} onOpenChange={setIsThinkingOpen}>
                  <TraceCollapsibleTrigger>
                    <TraceLine status="running">
                      <TraceTitle>Sto elaborando la descrizione...</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent className="whitespace-pre-wrap text-xs text-muted-foreground mt-2 pl-6">
                    Analisi dei tag inseriti, strutturazione del tono di voce e generazione dei contenuti in corso...
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              </Trace>
            </div>
          )}

          {props.descriptionAI && !loading && (
            <div className="rounded-lg border border-gray-200 bg-gray-50/50 dark:bg-gray-900/40 dark:border-gray-800 p-4 transition-all">
              <p className="mt-2 text-base font-medium text-gray-500 leading-relaxed">
                {props.descriptionAI} 
              </p>
            </div>
          )}         

          <SheetFooter className="flex items-center justify-end gap-3 pt-2 border-t">
            <button 
              type="submit" 
              disabled={props.tags.length === 0 || loading} 
              className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white shadow hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Generazione in corso..." : "Genera con IA"}
            </button>
            <SheetPrimitive.Close
              data-slot="sheet-close"
              render={
                <Button
                  type="button"
                  onClick={() => props.descriptionAIPassed(props.descriptionAI)}
                  variant="outline"
                  disabled={!props.descriptionAI || loading}
                  className="border-black-500 text-black-600 hover:bg-black-50 dark:hover:bg-black-950/50 px-4">
                  OK / Conferma
                </Button>}>
              <span className="sr-only">Close</span>
            </SheetPrimitive.Close>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default AddTopOpen;
