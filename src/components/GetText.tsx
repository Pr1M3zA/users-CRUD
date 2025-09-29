import React, { useState } from "react"

type GetTextProps = {
  buttonText: string;
  placeholder: string;
  id: string;
  onSubmit: (value: string) => void;
  clearTextOnSubmit: boolean;
};

function GetText ({id, placeholder, buttonText, onSubmit, clearTextOnSubmit}: GetTextProps) {
   const [value, setValue] = useState("");

   const handleFormSubmit = (event: React.FormEvent) => {
      event.preventDefault();
      onSubmit(value);
      if(clearTextOnSubmit) setValue("")
   }
   const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue(event.target.value);
   }

   return (
      <form onSubmit={handleFormSubmit} className="flex space-x-2">
         <input className="px-10 font-roboto font-medium border-2 border-cyan-950 bg-white text-sky-700"
            id={id}
            placeholder={placeholder}
            onChange={handleInputChange}
            value={value}
            type= "text"
         />
         <button type="submit" className="border-2 border-cyan-950 bg-white">{buttonText}</button>
      </form>
   )
}

export default GetText
  

