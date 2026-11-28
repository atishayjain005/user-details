import { useEffect, useState } from "react";

export function validateUsers(value) {
  if (!Array.isArray(value) || value.some(user => !user ||
    ![user.first_name, user.last_name, user.email].every(field => typeof field === "string" && field.trim()) ||
    !Number.isFinite(user.salary) || user.salary < 0)) {
    throw new Error("The user data has an invalid format.");
  }
  return value;
}

export default function useUsers() {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ users: [], loading: true, error: "" });
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 15000);
    setState({ users: [], loading: true, error: "" });
    async function load() {
      try {
        const response = await fetch(`${process.env.PUBLIC_URL || ""}/data.json`, { signal: controller.signal });
        if (!response.ok) throw new Error("The user data could not be loaded.");
        const users = validateUsers(await response.json());
        if (active) setState({ users, loading: false, error: "" });
      } catch (error) {
        if (active) setState({ users: [], loading: false, error: "Unable to load user data. Please try again." });
      } finally {
        clearTimeout(timeout);
      }
    }
    load();
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [attempt]);
  return { ...state, retry: () => setAttempt(value => value + 1) };
}
