

import { Button } from "@/components/ui/button"; 
import { Label } from "@/components/ui/label"; 
import { Input } from "@/components/ui/input"; 
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const AddProduct = (props:{
    submit: (e: React.FormEvent<HTMLFormElement>) => void, 
    handleInputChange:React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
}) => {
    return (<>
        <Sheet>
        <SheetTrigger render={<Button variant="outline">Open</Button>} />
        <SheetContent>
<form onSubmit={props.submit}>
            <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
            </SheetDescription>
            </SheetHeader>
            <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <div className="grid gap-3">
                <Label htmlFor="sheet-demo-name">Name</Label>
                <Input id="sheet-demo-name" onChange={props.handleInputChange} name="name" type="text" />
            </div> 
            <div className="grid gap-3">
                <Label htmlFor="sheet-demo-name">Price</Label>
                <Input id="sheet-demo-name" onChange={props.handleInputChange} name="price" type="number" />
            </div>
            <div className="grid gap-3">
                <Label htmlFor="sheet-demo-bio">Description</Label>
                <textarea 
                    rows={4} 
                    name="description" 
                    onChange={props.handleInputChange}
                    className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
                ></textarea>
            </div>
            </div>
            <SheetFooter>
            <Button type="submit">Save changes</Button>
            <SheetClose render={<Button variant="outline">Close</Button>} />
            </SheetFooter>

</form>
        </SheetContent>
        </Sheet>
    </>)
}

export default AddProduct; 