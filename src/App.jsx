import { useQuery } from "@tanstack/react-query";
import "./App.css";
import { option } from "./api/Api";
import {postsOptions} from "./api/Api.js"
function App() {
  const { data, isPending, isError } = useQuery(option());
  const posts = useQuery(postsOptions(data?.id))
return posts.data?.map((post) => {
   return <p key={post.id}>{post.title}</p>
  })
}

export default App;
