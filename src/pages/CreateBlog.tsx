import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { useState } from "react";


function CreateBlog() {

    const [dataForm, setDataForm] = useState({
        title: "",
        details: "",
    })


    const handleSubmit = (e) => {
        e.preventDefault();
    }


    const handleChange = (e) => {
        setDataForm({
            ...dataForm,
            [e.target.name]: e.target.value,
        });
    }

    console.log(dataForm);


    return (
        <div>
            <form onSubmit={handleSubmit} className="max-w-[600px] mx-auto mt-6 border-4 rounded-lg p-4">
                <Input value={dataForm.title} onChange={handleChange} name="title" className="mb-4" type="text" placeholder="title here" />

                <Textarea value={dataForm.details} onChange={handleChange} name="details" className="mb-4" placeholder="Type your message here." />

                <Select>
                    <SelectTrigger className="w-full mb-4">
                        <SelectValue placeholder="Select a fruit" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Fruits</SelectLabel>
                            <SelectItem value="apple">Apple</SelectItem>
                            <SelectItem value="banana">Banana</SelectItem>
                            <SelectItem value="blueberry">Blueberry</SelectItem>
                            <SelectItem value="grapes">Grapes</SelectItem>
                            <SelectItem value="pineapple">Pineapple</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Button className="hover:bg-indigo-400 hover:text-neutral-700">Add Blog</Button>
            </form>
        </div>
    );
}

export default CreateBlog;