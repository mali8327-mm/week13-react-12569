import { useEffect, useState } from 'react';

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then(setUsers);
    }, []);

    return (
        <div>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                    </li>
                ))}
            </ul>
        </div>
  );
}

export default UserList;