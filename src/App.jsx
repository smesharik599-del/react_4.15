import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!token) {
      return;
    }

    let cancelled = false;

    async function getCurrentUser() {
      try {
        const response = await fetch("https://realworld.habsida.net/api/user", {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Не удалось получить пользователя");
        }

        const data = await response.json();

        if (!cancelled) {
          setUser(data.user);
          localStorage.setItem("user", JSON.stringify(data.user));
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
        }
      }
    }

    getCurrentUser();

    return () => {
      cancelled = true;
    };
  }, [token]);

  function saveAuthUser(authUser) {
    localStorage.setItem("token", authUser.token);
    localStorage.setItem("user", JSON.stringify(authUser));

    setToken(authUser.token);
    setUser(authUser);
  }

  function updateUser(updatedUser) {
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  }

  return (
    <>
      <Header token={token} user={user} />

      <main>
        <Outlet
          context={{
            token,
            user,
            setToken,
            setUser,
            saveAuthUser,
            updateUser,
            logout,
          }}
        />
      </main>
    </>
  );
}

export default App;
