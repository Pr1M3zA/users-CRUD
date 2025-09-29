import { useEffect, useState } from "react";
import type { User } from "../types/User.type";
import HttpClient from "../utils/HttpClient";

const httpClient = new HttpClient();

const useGetUsers = () => {
   const [users, setUsers] = useState<User[]>([]);

   const getUsers = () => {
      httpClient.get("users/all").then(response => {
      response.json().then(data => {
        setUsers(data.users)
      }).catch(error => {
        console.log(error)
      })
    }).catch(error => {
      console.log(error)
    })
   }

   const addUserToList = (user:User) => {
      setUsers((prev) => [...prev, user])
   }

   useEffect(() => {
      getUsers()
   }, [])

   return{
      users,
      getUsers,
      addUserToList
   }
}

export default useGetUsers;