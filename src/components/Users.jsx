import { useEffect, useState } from "react";

export default function Users() {

    const [users, setUsers] = useState([])

    useEffect(() => {
        console.log("Initial render")
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(res => setUsers(res))
    }, []);

    useEffect(() => {
        console.log("Changed")
    }, [users])

    useEffect(() => {
        return () => {
            console.log("Removed")
        }
    })

    return (
        <div>
            <h2>Users </h2>
            <button onClick={() => console.log("test")}>Click me</button>
            <ul>
                {users.map(user =>
                    <li key={user.id}>{user.name}</li>
                )}
            </ul>
        </div>
    )
}
