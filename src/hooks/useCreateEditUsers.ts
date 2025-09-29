import type { CreateUserPayload, CreateUserResponse } from "../types/User.type"
import HttpClient from "../utils/HttpClient"

const httpClient = new HttpClient()


const useCreateEditUsers = () => {
   const createUser = async (data: CreateUserPayload) => {
      try {
         const response = await httpClient.post("users/add", data)
         const userData = await response.json()
         return userData as CreateUserResponse;
      }
      catch (error) {
         console.log(error)
         return null;
      }
   }

   const updateUser = async (data: CreateUserPayload) => {
      try {
         const response = await httpClient.post("users/update", data)
         const userData = await response.json()
         return userData as CreateUserResponse;
      }
      catch (error) {
         console.log(error)
         return null;
      }
   }

   const deleteUser = async (id: number) => {
      try {
         const response = await httpClient.delete(`users/delete/${id}`)
         const userData = await response.json()
         return userData as CreateUserResponse;
      }
      catch (error) {
         console.log(error)
         return null;
      }
   }

   return { createUser, updateUser, deleteUser }
   
}

export default useCreateEditUsers
