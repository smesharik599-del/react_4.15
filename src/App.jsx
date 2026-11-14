import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Routes } from 'react-router'
import { Link, Outlet } from "react-router";
import ArticlesPage from './pages/ArticlesPage';
// import ArticlePage from './pages/ArticlePage';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
          <Outlet />
        </main>
    </>
  )
}

export default App
