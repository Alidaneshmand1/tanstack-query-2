import { useQuery } from "@tanstack/react-query";
import "./App.css";

import {getUser} from "./api/Api.js"
function App() {
  const { data, isPending, isError, isFetching } = useQuery({
    queryKey:["user"],
    queryFn:getUser,
    refetchInterval:5000,
  });


  if (isPending) return <p>Loading...</p>;
  if(isFetching) return <p>is fetching</p>
  if (isError) return <p>Error!</p>;

  return (
     <div>
      <h2>{data.name}</h2>
      <p>{data.email}</p>

     
    </div>
  )
}

export default App;
