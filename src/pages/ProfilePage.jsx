import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";

function ProfilePage() {
  const { token } = useOutletContext();
  const [user, setUser] = useState(null);
  const userList = user
    ? [
        { value: user.username },
        { value: user.email },
        { value: user.bio },
        { value: user.image },
      ]
    : [];

  useEffect(() => {
    async function getProfile() {
      const response = await fetch("https://realworld.habsida.net/api/user", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Wrong");
      }

      const data = await response.json();
      setUser(data.user);
    }

    getProfile();
  }, [token]);

  return (
    <>
      {user && (
        <div>
          {userList.map((obj, index) => (
            <p key={index}>{obj.value}</p>
          ))}
        </div>
      )}
    </>
  );
}

export default ProfilePage;
