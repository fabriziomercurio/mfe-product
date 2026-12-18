import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetFooter } from "@/components/ui/sheet"
import AddTagInput from "./AddTagInput";
import { useState } from "react";

const AddTopOpen = (props: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  handleKeywordsChange: any;
  submit: any
}) => {
  const [tags, setTags] = useState<string[]>(["Modern", "Slim"]);
  return (<>
    <Sheet open={props.isOpen} onOpenChange={props.setIsOpen}>
      <SheetContent side="top" className="mx-auto max-w-2xl rounded-b-xl">

        <form onSubmit={props.submit}>

          <div className="py-4">
            <p className="text-sm text-muted-foreground">

              <AddTagInput value={tags}

                onChange={(newTags) => {
                  setTags(newTags);               // Aggiorna lo stato locale (se ti serve)
                  props.handleKeywordsChange(newTags); // Aggiorna lo stato nel hook principale
                }}
                placeholder="Premi Invio per aggiungere..." />

            </p>
          </div>
          <SheetFooter>
            <SheetClose className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
              Chiudi
            </SheetClose>
            <Button type="submit">Generate</Button>
            <Button type="submit" disabled>Save</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  </>)

}

export default AddTopOpen;