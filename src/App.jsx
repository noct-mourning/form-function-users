import { useEffect, useState } from "react";
import Header from "./components/Header";
import UserList from "./components/UserList";
import Loading from "./components/Loading";


function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }

        const data = await response.json();

        setUsers(data.slice(0, 8));
      } catch (err) {
        setError("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="app">
    <Header />

    {loading && <Loading />}

    {error && <p className="error">{error}</p>}

    {!loading && !error && <UserList users={users} />}
    </div>
  );
}

export default App;
