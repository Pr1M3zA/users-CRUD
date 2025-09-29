import { useEffect, useState } from "react"
import GetText from "./components/GetText"
import UserItem from "./components/UserItem"
import type { User } from "./types/User.type"
import AddEditForm from "./components/AddEditForm"
import useCreateEditUsers from "./hooks/useCreateEditUsers"
import useGetUsers from "./hooks/useGetUsers"

const emptyUser = {id: 0, name: "", email: "", created: new Date().toISOString()}


function App() {
  const buttonStyle1 = "bg-cyan-950 text-white hover:bg-cyan-900"
  const buttonStyle2 = "bg-slate-400 text-slate-600 hover:bg-slate-500 hover:text-slate-700"

  const [adding, setAdding] = useState(true)
  const [user, setUser] = useState<User>(emptyUser)
  const [strSearch, setStrSearch] = useState("")
  const { users, addUserToList, getUsers } = useGetUsers()
  const { createUser, updateUser, deleteUser } = useCreateEditUsers()

  const handleOnSubmit = async (user: User) => {
    if(user.name.length > 0 && user.email.length > 0) {
      const usr = users.filter(u => u.id === user.id)

      if(usr.length > 0) {
        await updateUser( {user: {...user, created: new Date().toISOString()}})
        getUsers()
      }
      else {
        const newUser = await createUser( { user: {...user, created: new Date().toISOString()}})
        if(newUser) addUserToList(newUser.user)
      }
    }
    else
      alert("Se requiere nombre y correo electrónico")
  }

  const handleDeleteUser = async (id: number) => {
    await deleteUser(id);
    getUsers();
  }

  const handleSearchUser = (value: string) => {
    setStrSearch(value.toLowerCase())
  }

  const handleEditUser = (id: number) => {
    const usr = users.filter(u => u.id === id)
    if(usr.length > 0) setUser(usr[0])
  }

  useEffect(() => {
    setUser(emptyUser)
    setStrSearch("")
  }, [adding])


  return (
    <div className="h-screen bg-sky-100">
      <div className="text-center py-5 font-montserrat font-black text-5xl text-cyan-950">
        <h1>Usuarios</h1>
      </div>
      <div className="flex justify-center px-10 pb-5 space-x-5 font-roboto font-semibold">
        <button type="button" onClick={() => setAdding(true)} className={`px-5 rounded-4xl ${adding ? buttonStyle1 : buttonStyle2}`}>Agregar usuario</button>
        <button type="button" onClick={() => setAdding(false)} className={`px-5 rounded-4xl ${!adding ? buttonStyle1 : buttonStyle2}`}>Buscar usuario</button>
      </div>
      <div className="flex pb-5 justify-center">
        {adding && (<AddEditForm user={user} onSubmit={handleOnSubmit} loading={false}/>)}
        {!adding && (<GetText id="search" placeholder="Buscar usuario" buttonText="🔎" clearTextOnSubmit={false} onSubmit={(value) => handleSearchUser(value)}></GetText>)}
      </div>
      <div>
        {users.filter(user => user.name.toLowerCase().includes(strSearch) || adding || user.email.toLowerCase().includes(strSearch))
          .map(user => <UserItem key={user.id} user={user} onDelete={(id) => handleDeleteUser(id)} onEdit={(id) => handleEditUser(id)} />)}
      </div>
    </div>
  )
}

export default App
