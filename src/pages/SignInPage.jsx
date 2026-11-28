import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useOutletContext } from "react-router";
import { showServerErrors } from "../Api/apiErrors";

function SignInPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const { saveAuthUser } = useOutletContext();

  async function onSubmit(data) {
    try {
      const response = await fetch(
        "https://realworld.habsida.net/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user: {
              email: data.email,
              password: data.password,
            },
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        showServerErrors(result.errors, setError);
        return;
      }

      saveAuthUser(result.user);
      navigate("/");
    } catch {
      setError("root.server", {
        type: "server",
        message: "Не удалось подключиться к серверу.",
      });
    }
  }

  return (
    <div>
      <h1>Sign In</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Введите email",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Введите корректный email",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Введите пароль",
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}

        {errors.root?.server && <p>{errors.root.server.message}</p>}

        <button type="submit" disabled={isSubmitting}>
          Sign In
        </button>
      </form>
    </div>
  );
}

export default SignInPage;
