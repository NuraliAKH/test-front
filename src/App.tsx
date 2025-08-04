import React, { useState } from "react";
import { useUsers } from "./hooks/useUsers";
import UserCard from "./components/UserCard";
import UserPopup from "./components/UserPopup";
import { User } from "./types/User";

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const users = useUsers(search);
  console.log("Users fetched:", users);

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="search-bar"
      />

      <div className="user-grid">
        {users.data.map(user => (
          <UserCard key={user.id} user={user} onClick={() => setSelectedUser(user)} />
        ))}
      </div>

      {selectedUser && <UserPopup user={selectedUser} onClose={() => setSelectedUser(null)} />}
    </div>
  );
};

export default App;
