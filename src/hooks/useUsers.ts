import { useEffect, useState } from "react";
import { User } from "../types/User";

export const useUsers = (term: string) => {
  const [users, setUsers] = useState<{ data: User[] }>({ data: [] });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`http://127.0.0.1:3000${term ? `?term=${term}` : ""}`, {
      signal: controller.signal,
    })
      .then(res => res.json())
      .then(setUsers)
      .catch(() => {});

    return () => controller.abort();
  }, [term]);

  return users;
};
