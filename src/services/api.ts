
import axios from "axios";

import type { Todo } from "../types/todos"
import {type Project} from "../types/projects";
import type { Product } from "../types/product";


const BaseURL = "http://localhost:8000/";
const axiosInstance = axios.create({baseURL:BaseURL
});


export const getTodosIds=async ()=>{
    
    return(await axiosInstance.get<Todo[]>("todos")).data.map(todo=>todo.id);

}
export const getTodo=async (id:number)=>{
    // console.log(id,typeof id);
    return(await axiosInstance.get<Todo>(`todos/${id}`)).data;

}

export const createTodo=async (data:Todo)=>{
    // console.log(id,typeof id);

    await axiosInstance.post<Todo>(`todos`,data);

}
export const updateTodo = async (data: Todo) => {
    await axiosInstance.put(`todos/${data.id}`, data);
  };
  
  export const deleteTodo = async (id: number) => {
    await axiosInstance.delete(`todos/${id}`);
  };
  
  export const getProjects = async (page = 1) => {
    return (await axiosInstance.get<Project[]>(`projects?_page=${page}&_limit=3`))
      .data;
  };
  export const getProducts = async ({ pageParam }: { pageParam: number }) => {
    return (
      await axiosInstance.get<Product[]>(
        `products?_page=${pageParam + 1}&_limit=4`
      )
    ).data;
  };
  
  export const getProduct = async (id: number) => {
    return (await axiosInstance.get<Product>(`products/${id}`)).data;
  };