import { Input } from "@/components/ui/input";
import { useContext, useMemo, useState } from "react";
import GlobalContext from "../../context/GlobalContext";
import { Button } from "../ui/button";



const Settings = () => {
    const { apiKey, setApiKey } = useContext(GlobalContext)
    const disabled = localStorage.getItem('geminiApiKey') === apiKey
    const [_disabled, setDisabled] = useState()

    const updateApiKey = (e) => {
        setApiKey(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem("geminiApiKey", apiKey)
        setDisabled(true);
    }

    return (
        <div className="flex flex-col gap-3 p-5 bg-white rounded-lg h-full">
            <div>
                <h1 className="text-2xl font-medium w-fit">Enter your google <span className="gradient-text">Gemini</span> api key:</h1>
                <span className="mr-2">Get API key from here:</span>
                <a className="text-primary hover:underline" href="https://aistudio.google.com/app/apikey" target="_blank">here.</a>
            </div>


            <form onSubmit={handleSubmit} className="flex gap-3 mt-2">
                <Input placeholder="Api key" type="password" className="w-[50%]" value={apiKey} onChange={updateApiKey} />
                <Button disabled={disabled || _disabled} type="submit">Save</Button>
            </form>

        </div>
    )

}
export default Settings;
