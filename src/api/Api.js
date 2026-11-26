import { queryOptions } from "@tanstack/react-query";
async function apiFunction (){
    const Data = await fetch("https://jsonplaceholder.typicode.com/users/1");
    return Data.json()
}
 export function option(){
    return queryOptions({
        queryKey:['user'],
        queryFn:apiFunction,
    })
 }
 async function getData(userId){
   const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
   return response.json()
 }
 export function postsOptions(userId){
    return queryOptions({
        queryKey:['posts' , userId],
        queryFn:() => getData(userId),
        enabled:!!userId,
    })
 }
export default getData
