import type { User } from "../types/User.type"


type userProps = {
   user: User;
   onDelete: (id: number) => void;
   onEdit: (id: number) => void;
}

function UserItem ({user, onDelete, onEdit}: userProps) {
   return (
      <li key={user.id} className="p-3 flex justify-center">
         <div className="flex justify-between w-1/2 py-1 pl-5 rounded-4xl bg-white text-cyan-950">
            <div className="font-bold">{user.name}</div>
            <div>{user.email}</div>
            <div className="px-1 space-x-2">
               <button onClick={() => onEdit(user.id)} className="rounded-4xl bg-blue-100 text-3xl" >✍️</button>
               <button onClick={() => onDelete(user.id)} className="rounded-4xl bg-orange-800 text-3xl" >🗑️</button>
            </div>
         </div>
      </li>
   )
}

export default UserItem;