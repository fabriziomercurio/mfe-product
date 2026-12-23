import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import AddTagInput from "./AddTagInput";
import { useState } from "react";

const AddTopOpen = (props: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  handleKeywordsChange: any;
  generateAI: (e: React.FormEvent<HTMLFormElement>) => void;
  descriptionGenerateAI: string;
  descriptionAIPassed: any;
  isLoading?: boolean;
}) => {
  const [tags, setTags] = useState<string[]>(["Modern", "Slim"]); 
  const [isThinkingOpen, setIsThinkingOpen] = useState(true);
  const [internalLoading, setInternalLoading] = useState(false);
  
  const loading = props.isLoading ?? internalLoading;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Generazione IA avviata...");
    
    setInternalLoading(true);
    
    try {
      // Creiamo una promessa che esegue la tua funzione di generazione
      const aiPromise = props.generateAI ? props.generateAI(e) : Promise.resolve();
      
      // CREHIAMO UN RITARDO MINIMO (es. 1.8 secondi) 
      // Questo assicura che l'animazione di "Thinking" si veda sempre chiaramente, 
      // anche se l'IA risponde in un millisecondo.
      const minDelay = new Promise((resolve) => setTimeout(resolve, 1800));

      // Aspettiamo che finiscano ENTRAMBI (la risposta dell'IA e il tempo minimo)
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
                value={tags} 
                onChange={(newTags) => { 
                  setTags(newTags);             
                  props.handleKeywordsChange(newTags); 
                }}
                placeholder="Premi Invio per aggiungere..." 
              />
            </div>
          </div> 

          {/* SEZIONE TRACE / ANIMAZIONE PENSIERO IA */}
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

          {/* Sezione Risultato IA (Mostrato solo se esiste e non sta caricando) */}
          {props.descriptionGenerateAI && !loading && (
            <div className="rounded-lg border border-gray-200 bg-gray-50/50 dark:bg-gray-900/40 dark:border-gray-800 p-4 transition-all">
              <p className="mt-2 text-base font-medium text-gray-500 leading-relaxed">
                {props.descriptionGenerateAI} 
              </p>
            </div>
          )}         

          <SheetFooter className="flex items-center justify-end gap-3 pt-2 border-t">
            <button 
              type="submit" 
              disabled={tags.length === 0 || loading} 
              className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white shadow hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Generazione in corso..." : "Genera con IA"}
            </button>

            <Button 
              type="button" 
              onClick={() => props.descriptionAIPassed(props.descriptionGenerateAI)} 
              variant="outline"
              disabled={!props.descriptionGenerateAI || loading}
              className="border-black-500 text-black-600 hover:bg-black-50 dark:hover:bg-black-950/50 px-4"
            >
              OK / Conferma
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default AddTopOpen;
