import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Routes } from 'react-router'
import { Link, Outlet } from "react-router";
import ArticlesPage from './pages/ArticlesPage';
// import ArticlePage from './pages/ArticlePage';
import SignUpPage from './pages/SignUpPage';
function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  console.log(token)
  return (
    <>
      <header>
        {token ? (
          <nav>
            <Link to="/new-article">New Article</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/settings">Settings</Link>
          </nav>) : (
          <nav>
            <Link to="/sign-up">Sign Up</Link>
            <Link to="/sign-in">Sign In</Link>
          </nav>)}
      </header>
      <main>
          <Outlet context={{ token, setToken }} />
        </main>
    </>
  )
}

export default App
