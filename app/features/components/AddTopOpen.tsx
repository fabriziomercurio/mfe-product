import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

const AddTopOpen = (props: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) => {
  return (<>
    <Sheet open={props.isOpen} onOpenChange={props.setIsOpen}>
      <SheetContent side="top" className="mx-auto max-w-2xl rounded-b-xl">
        <SheetHeader>
          <SheetTitle>Titolo della finestra</SheetTitle>
          <SheetDescription>
            Qui puoi inserire un form, un avviso importante, dei filtri di ricerca o qualsiasi altro contenuto.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <p className="text-sm text-muted-foreground">
            Contenuto personalizzato del tuo popup...
          </p>
        </div>
        <SheetFooter>
          <SheetClose className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
            Chiudi
          </SheetClose>
          <Button type="submit">Conferma</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  </>)

}

export default AddTopOpen;