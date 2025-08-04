import React from "react";
import { User } from "../types/User";

type Props = {
  user: User;
  onClick: () => void;
};

const UserCard: React.FC<Props> = ({ user, onClick }) => (
  <div className="user-card" onClick={onClick}>
    <h3>{user.name}</h3>
    <p>📱 {user.phone}</p>
    <p>✉️ {user.email}</p>
  </div>
);

export default UserCard;
