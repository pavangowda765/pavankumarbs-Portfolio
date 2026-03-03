import React, { useState } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [showAll, setShowAll] = useState(false)

  const SAMPLES = [
    {
      id: '1',
      title: 'Brihaspati gurukula Astro',
      subtitle: 'Flutter App',
      badge: 'Cross-Platform',
      description: 'A comprehensive full-stack ecosystem for astrological consultations. Features real-time bookings, digital charts, and seamless payment integration.',
      tech: ['Flutter'],
      link: '#',
      image: '/assets/Brihaspati_no_bg.png',
      customHeight: 'h-80'
    },
    {
      id: '2',
      title: 'DhanikX Tech Support',
      subtitle: 'Flutter App',
      badge: 'Cross-Platform',
      description: 'A premium personal finance management app with automated transaction grouping, visual insights, and encrypted vault storage.',
      tech: ['Flutter'],
      link: '#',
      image: '/assets/DhanikX.png'
    },
    {
      id: '3',
      title: 'Pavan Portfolio v1',
      subtitle: 'Web Site',
      badge: 'Portfolio',
      description: 'The first iteration of my personal portfolio, built with focus on clean aesthetics and responsive design using React and Tailwind CSS.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
    },
    {
      id: '4',
      title: 'Car Rental Website',
      subtitle: 'Web Application',
      badge: 'Full Stack',
      description: 'A comprehensive car rental platform with real-time availability, secure booking system, and admin dashboard for fleet management.',
      tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2670&auto=format&fit=crop'
    }
  ]

  const displayedProjects = showAll ? SAMPLES : SAMPLES.slice(0, 2)

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter mb-4">FEATURED PROJECTS</h2>
              <p className="text-slate-500 text-lg max-w-2xl font-medium">
                Mobile-first applications built for scale and performance.
              </p>
            </div>
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-2 whitespace-nowrap"
            >
              {showAll ? 'Show Less' : 'View All Projects'}
              <span className={`text-xl transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}>
                {showAll ? '↑' : '↓'}
              </span>
            </button>
          </div>

          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {displayedProjects.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
