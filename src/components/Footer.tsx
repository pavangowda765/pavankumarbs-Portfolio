import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t">
      <div className="container py-6 text-sm text-slate-600 flex items-center justify-between">
        <div>© {new Date().getFullYear()} PavanKumar B S. Built with React + Vite.</div>
        <div>Made with ♥︎</div>
      </div>
    </footer>
  )
}
