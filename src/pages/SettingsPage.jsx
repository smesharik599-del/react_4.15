import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useOutletContext } from "react-router";
import { showServerErrors } from "../Api/apiErrors";

function SettingsPage() {
  const navigate = useNavigate();

  const { user, updateUser, logout } = useOutletContext();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      bio: "",
      image: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        username: user.username || "",
        email: user.email || "",
        password: "",
        bio: user.bio || "",
        image: user.image || "",
      });
    }
  }, [user, reset]);

  async function onSubmit(data) {
    try {
      const updatedUser = {
        username: data.username,
        email: data.email,
        bio: data.bio || "",
        image: data.image || "",
      };

      if (data.password) {
        updatedUser.password = data.password;
      }

      const response = await fetch("https://realworld.habsida.net/api/user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          user: updatedUser,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        showServerErrors(result.errors, setError);
        return;
      }

      updateUser(result.user);
      reset({
        username: result.user.username || "",
        email: result.user.email || "",
        password: "",
        bio: result.user.bio || "",
        image: result.user.image || "",
      });
    } catch {
      setError("root.server", {
        type: "server",
        message: "Не удалось подключиться к серверу.",
      });
    }
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  if (!user) {
    return <p>Загрузка профиля...</p>;
  }

  return (
    <div>
      <h1>Settings</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("username", {
            required: "Введите имя пользователя",
          })}
          placeholder="Username"
        />
        {errors.username && <p>{errors.username.message}</p>}

        <input
          {...register("email", {
            required: "Введите email",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Введите корректный email",
            },
          })}
          placeholder="Email"
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          {...register("password", {
            validate: (value) =>
              !value ||
              (value.length >= 6 && value.length <= 40) ||
              "Новый пароль должен содержать от 6 до 40 символов",
          })}
          type="password"
          placeholder="New Password (optional)"
        />
        {errors.password && <p>{errors.password.message}</p>}

        <input {...register("bio")} placeholder="Bio (optional)" />

        <input
          {...register("image", {
            validate: (value) =>
              !value ||
              (value.length >= 6 && value.length <= 40) ||
              "Новый пароль должен содержать от 6 до 40 символов",
          })}
          placeholder="Image URL (optional)"
        />
        {errors.image && <p>{errors.image.message}</p>}

        {errors.root?.server && <p>{errors.root.server.message}</p>}

        <button type="submit" disabled={isSubmitting}>
          Save
        </button>
      </form>

      <hr />

      <button type="button" onClick={handleLogout}>
        Log Out
      </button>
    </div>
  );
}

export default SettingsPage;
