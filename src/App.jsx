// import { useState } from "react"
// import { useQuery } from '@tanstack/react-query';
import { useEffect, useState} from "react";
function App() {

  

// type User = {
//   id: number;
//   name: string;
//   email: string;
//   address: {
//     city: string;
//   };
// };
  // const [count, setCount] = useState(0)


  //will render on every refesh of the component
  // useEffect(() => {
  //   alert("I will run only once when the component is mounted")
  // })

  

  // variannt: runs only on the first render of the component
  // ✅ Effect runs once after first render
  // useEffect(() => {
  //   alert("I will run only once when the component is mounted")
  // }, [])

  // will render only when the count variable get change
  // runs after the count updated and before the ui get update
  // useEffect(() => {
  //   alert("I will run on each render")
  // }, [count])

  // useEffect(() => {
  //   // alert("On Click count get updated and before the ui get update")

  //   //cleanup function: runs before the component get unmounted and before the next render
  //   return () => {
  //     //removing the older count here.
  //     alert("I will run before the component get unmounted and before the next render")
  //   }
  // }, [count])


  // useEffect(() => {
  //   console.log("Effect runs before the ui get update")

  //   return () => {
  //     console.log("Cleanup function runs before the next render and before the ui get update")
  //   }
  // })

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        return response.json();
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((err) => {
        setError(err.message);
      })  
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // let handleClick = () => {
  //   setCount(prev => setCount(prev +  1))
  // }

    return (
    <div>
      <h1>Users List</h1>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {users.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default App
