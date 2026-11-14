import {useForm} from "react-hook-form";
import { useOutletContext } from 'react-router';
import { useNavigate } from 'react-router';
function SettingsPage() {
  const navigate = useNavigate()
  const {register, handleSubmit, watch, formState: { errors }} = useForm();
  const password = watch('password')
  const {token} = useOutletContext();
  const {setToken} = useOutletContext();
  function LogOut(){
    localStorage.removeItem('token')
    setToken('null')
    navigate('/')
  }
  async function onSubmit(data) {
    const result = await fetch('https://realworld.habsida.net/api/user', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        user: {
          username: data.username,
          email: data.email,
          password: data.password,
          bio: data.bio,
          image: data.image
        }
      })
    }
    );
    if (!result.ok) {
      throw new Error('Network response was not ok');
    } else{
        console.log('Done')
    }
  }
  return (
    <div>
      <h1>Settings</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("username", { required: 'Введите имя', minLength: { value: 3, message: 'Имя должно содержать не менее 3 символов' }, maxLength: { value: 20, message: 'Имя должно содержать не более 20 символов' } })} placeholder="Username" />
        {errors.username && <p>{errors.username.message}</p>}
        
        <input {...register("email", { required: 'Введите email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Введите корректный email' } })} placeholder="Email" />
        {errors.email && <p>{errors.email.message}</p>}
        <input {...register("password", { required: 'Введите пароль', minLength: { value: 6, message: 'Пароль должен содержать не менее 6 символов' }, maxLength: { value: 40, message: 'Пароль должен содержать не более 40 символов' } })} type="password" placeholder="Password" />
        {errors.password && <p>{errors.password.message}</p>}
        <input {...register("confirmPassword", { required: 'Подтвердите пароль', validate: value => value === password || 'Пароли не совпадают' })} type="password" placeholder="Confirm Password" />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        <input {...register("bio", { required: 'Введите биографию', minLength: { value: 6, message: 'Биография должна содержать не менее 6 символов' }, maxLength: { value: 160, message: 'Биография должна содержать не более 160 символов' } })} placeholder="Bio" />
        {errors.bio && <p>{errors.bio.message}</p>}
        <input {...register("image", { required: 'Введите URL изображения', required: 'вставьте картинку' })} placeholder="Image URL" />
        {errors.image && <p>{errors.image.message}</p>}
        <input {...register("agree", { required: 'Вы должны согласиться с условиями' })} type="checkbox" />
        {errors.agree && <p>{errors.agree.message}</p>}
        <label htmlFor="agree">I agree to the terms and conditions</label>
        <br />
        <button type="submit">Sign Up</button>
        <button type="button" onClick={() => console.log(localStorage.getItem('token'))}>Sign In</button>
      </form>
      <button type = 'button' onClick = {LogOut}>LogOut</button>
    </div>
  );
}

export default SettingsPage;