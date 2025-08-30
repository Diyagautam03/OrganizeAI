import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import GlobalContext from "../../context/GlobalContext";
import { useContext, useState } from "react";
import { PiWarningOctagonLight } from "react-icons/pi";




export const ApiKeyDialog = () => {
    const [input, setInput] = useState("");
    const { showPopUp, setShowPopUp, setApiKey } = useContext(GlobalContext)

    const handleSubmit = (event) => {
        event.preventDefault();
        setApiKey(input)
        localStorage.setItem("geminiApiKey", input)
        setShowPopUp(false)

    }

    return (
        <>
            {showPopUp && <Dialog defaultOpen>

                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Enter Gemini API Key</DialogTitle>
                        <DialogDescription>
                            <div className="flex flex-col gap-2">
                                <div className="text-rose-500 flex gap-1 justify-center p-2">
                                    <PiWarningOctagonLight className="mt-[2px]" />
                                    You need to provide your Gemini API key to use the app.
                                </div>
                                <div className="flex">
                                    <span className="text-primary mr-2">Get API key from here:</span>
                                    <a href="https://aistudio.google.com/app/apikey" target="_blank">https://aistudio.google.com/apikey</a>
                                </div>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="grid gap-3">
                        <Input
                            type="text"
                            placeholder="Paste your API key here"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />

                        <DialogFooter className="sm:justify-start mt-4">
                            <Button type="submit">Save</Button>
                            <DialogClose>
                                <Button type="button" variant="secondary">
                                    Close
                                </Button>
                            </DialogClose>
                        </DialogFooter>
                    </form>


                </DialogContent>
            </Dialog >
            }

        </>
    )
}
