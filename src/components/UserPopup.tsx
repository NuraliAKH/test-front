import React from "react";
import { User } from "../types/User";

type Props = {
  user: User;
  onClose: () => void;
};

const UserPopup: React.FC<Props> = ({ user, onClose }) => (
  <div className="popup-overlay" onClick={onClose}>
    <div className="popup-content" onClick={e => e.stopPropagation()}>
      <button className="close-btn" onClick={onClose}>
        ✖
      </button>
      <h2>{user.name}</h2>
      <p>
        <b>Телефон:</b> {user.phone}
      </p>
      <p>
        <b>Почта:</b> {user.email}
      </p>
      <p>
        <b>Дата приема:</b> {user.hire_date}
      </p>
      <p>
        <b>Должность:</b> {user.position}
      </p>
      <p>
        <b>Подразделение:</b> {user.department}
      </p>
      <p>
        <b>Доп. информация:</b> {user.info}
      </p>
    </div>
  </div>
);

export default UserPopup;
