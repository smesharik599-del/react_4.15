import ReactMarkdown from 'react-markdown';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useParams } from 'react-router';
import { getArticle } from '../Api/getApi';
import { useForm } from 'react-hook-form';

function SignUpPage() {
    const {register, handleSubmit, watch, formState: { errors }} = useForm();
    const password = watch('password');
    async function onSubmit(data) {
       const response = await fetch('https://realworld.habsida.net/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            user: {
                username: data.username,
                email: data.email,
                password: data.password,
            },
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      console.log(result);
      localStorage.setItem('token', result.user.token);
    }
  return (
    <div>
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("username", { required: 'Введите имя', minLength: { value: 3, message: 'Имя должно содержать не менее 3 символов' }, maxLength: { value: 20, message: 'Имя должно содержать не более 20 символов' } })} placeholder="Username" />
        {errors.username && <p>{errors.username.message}</p>}
        
        <input {...register("email", { required: 'Введите email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Введите корректный email' } })} placeholder="Email" />
        {errors.email && <p>{errors.email.message}</p>}
        <input {...register("password", { required: 'Введите пароль', minLength: { value: 6, message: 'Пароль должен содержать не менее 6 символов' }, maxLength: { value: 40, message: 'Пароль должен содержать не более 40 символов' } })} type="password" placeholder="Password" />
        {errors.password && <p>{errors.password.message}</p>}
        <input {...register("confirmPassword", { required: 'Подтвердите пароль', validate: value => value === password || 'Пароли не совпадают' })} type="password" placeholder="Confirm Password" />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        <input {...register("agree", { required: 'Вы должны согласиться с условиями' })} type="checkbox" />
        {errors.agree && <p>{errors.agree.message}</p>}
        <label htmlFor="agree">I agree to the terms and conditions</label>
        <br />
        <button type="submit">Sign Up</button>
        <button type="button" onClick={() => console.log(localStorage.getItem('token'))}>Sign In</button>
      </form>
    </div>
  )
}

export default SignUpPage;