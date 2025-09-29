import React, { useEffect, useState } from "react"
import type { User } from "../types/User.type"

const formDefValues = {id: 0, name: "", email: "", created: new Date().toISOString()}

type AddEditFormProps = {
   user: User;
   onSubmit: (value: User) => void;
   loading: boolean;
}

const AddEditForm = ({user, onSubmit, loading}:AddEditFormProps) => {
   const [formState, setFormState] = useState(user)

   const handleFormSubmit = (event: React.FormEvent) => {
      event.preventDefault();
      onSubmit(formState);
      setFormState(formDefValues);
   }

   const handleInputChange = (key: keyof User) => {
      return (event: React.ChangeEvent<HTMLInputElement>) => {
         setFormState({...formState, [key]: event.target.value})
      }
   }

   const handleReset = () => {
      setFormState(formDefValues)
   }

   useEffect(() => {
      setFormState(user)
   }, [user])

   return (
      <form onSubmit={handleFormSubmit} onReset={handleReset} className="flex space-x-2">
         <input className="px-10 font-roboto font-medium border-2 border-cyan-950 bg-white text-sky-700"
            id="name"
            placeholder="Nombre"
            onChange={handleInputChange("name")}
            value={formState.name}
            type= "text"
            disabled = {loading}
         />
         <input className="px-10 font-roboto font-medium border-2 border-cyan-950 bg-white text-sky-700"
            id="email"
            placeholder="Correo electrónico"
            onChange={handleInputChange("email")}
            value={formState.email}
            type= "email"
            disabled = {loading}
         />
         <button type="submit" className="px-5 bg-sky-700 text-white">Guardar</button>
         {formState.id !== 0 && (<button type="reset" className="px-5 bg-amber-700 text-white">Cancelar</button>)}
      </form>
   )
} 

export default AddEditForm;