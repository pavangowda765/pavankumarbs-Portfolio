import React from 'react'
import { Link } from 'react-router-dom'

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-[32px] border border-slate-100 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300">
    <div className="text-4xl mb-6">{icon}</div>
    <h3 className="text-xl font-black text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
)

export default function Home() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container">
        <div className="max-w-3xl">
          <h1 className="text-6xl lg:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter">
            Hi — I'm PavanKumar B S
            <span className="block text-2xl lg:text-3xl text-slate-400 mt-6 font-bold">
              Aspiring Software Developer | UI Design in Figma | Always Learning
            </span>
          </h1>
          <p className="mt-8 text-lg lg:text-xl text-slate-500 leading-relaxed max-w-2xl">
            I create polished web applications and mobile-friendly experiences with focus on performance, beautiful design, and delightful UX.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/projects" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">See Projects</Link>
            <Link to="/contact" className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-colors">Contact</Link>
          </div>
          <div className="mt-8 flex gap-6">
            <a href="https://github.com/pavanbs" target="_blank" rel="noopener" className="text-slate-400 hover:text-slate-900 font-bold transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/1pavankumarbs/" target="_blank" rel="noopener" className="text-slate-400 hover:text-slate-900 font-bold transition-colors">LinkedIn</a>
          </div>
        </div>

        {/* Home Features / Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-32">
          <FeatureCard
            icon="📱"
            title="App Development"
            description="Crafting high-performance hybrid apps with Flutter and Firebase."
          />
          <FeatureCard
            icon="💻"
            title="Web Solutions"
            description="Building responsive, accessible, and fast-loading web applications."
          />
          <FeatureCard
            icon="🎨"
            title="UI/UX Design"
            description="Designing clean, modern, and user-centric interfaces for all devices."
          />
        </div>
      </div>
    </section>
  )
}
