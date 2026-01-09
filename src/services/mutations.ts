import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Todo } from "../types/todos"
import { createTodo, deleteTodo, updateTodo } from "./api"

export const useCreateTodo =()=>{
 const queryClient = useQueryClient();

                    return useMutation({
                        mutationFn: (data:Todo) => 
                           createTodo(data),
                           onMutate:()=>{
                                console.log("Mutate")
                           }
                           ,onError:()=>{
                            console.log("Error")
                           },
                           onSuccess:()=>{
                            console.log("Success")
                           },
                           onSettled:async(data,error,variables)=>{

                            console.log("Settled")
                            if(error){
                                console.log(error)
                           }else if(data){
                            console.log(data);

                           }else{ console.log(variables)
                              await queryClient.invalidateQueries({queryKey:["todos"]})
                            }
                            
                         }
                    
                })
}

export function useUpdateTodo() {
     const queryClient = useQueryClient();
   
     return useMutation({
       mutationFn: (data: Todo) => updateTodo(data),
   
       onSettled: async (_, error, variables) => {
         if (error) {
           console.log(error);
         } else {
           await queryClient.invalidateQueries({ queryKey: ["todos"] });
           await queryClient.invalidateQueries({
             queryKey: ["todo", { id: variables.id }],
           });
         }
       },
     });
   }
   
   export function useDeleteTodo() {
     const queryClient = useQueryClient();
     return useMutation({
       mutationFn: (id: number) => deleteTodo(id),
   
       onSuccess: () => {
         console.log("deleted successfully");
       },
   
       onSettled: async (_, error) => {
         if (error) {
           console.log(error);
         } else {
           await queryClient.invalidateQueries({ queryKey: ["todos"] });
         }
       },
     });}