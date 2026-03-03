import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-violet-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`
    }
  >
    {children}
  </NavLink>
)

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold">P</div>
          <span className="font-semibold">PavanKumar B S</span>
        </Link>
        <nav className="flex items-center gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/education">Education</NavItem>
          <NavItem to="/skills">Skill</NavItem>
          <NavItem to="/certificates">Certificates</NavItem>
          <NavItem to="/projects">Project</NavItem>
          <NavItem to="/about">About</NavItem>
        </nav>
      </div>
    </header>
  )
}
