import { useOutletContext } from 'react-router';
import { useForm } from 'react-hook-form';
function SignInPage() {
    const {register, handleSubmit, formState:{errors}} = useForm(); 
    const { setToken } = useOutletContext();
    async function onSubmit(data) {
        const response = await fetch('https://realworld.habsida.net/api/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                user: {
                    email: data.email,
                    password: data.password
                }   
            })
        });
        const result = await response.json();
        if (response.ok) {
            localStorage.setItem('token', result.user.token);
            setToken(result.user.token);
        }
    }
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="email" placeholder="Email" {...register("email", { required: 'Введите email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Введите корректный email' } })} />
        {errors.email && <p>{errors.email.message}</p>}
        <input type="password" placeholder="Password" {...register("password", { required: 'Введите пароль' })} />
        {errors.password && <p>{errors.password.message}</p>}
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default SignInPage;