import { BrowserRouter, Routes, Route, NavLink } from 'react-router'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <div className="container">
          <h1>ДЗ 43.1 React Router</h1>

          <nav className="nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')}
            >
              Contact
            </NavLink>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App