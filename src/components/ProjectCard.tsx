import React from 'react'

type Project = {
  id: string
  title: string
  description: string
  tech?: string[]
  link?: string
  image?: string
  badge?: string
  subtitle?: string
  customHeight?: string
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-pointer flex flex-col h-full">
      <div className={`${project.customHeight || 'h-48'} bg-slate-50 flex items-center justify-center overflow-hidden relative transition-all duration-500`}>
        {project.badge && (
          <span className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-extrabold text-violet-600 uppercase tracking-wider shadow-sm">
            {project.badge}
          </span>
        )}
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center text-white text-4xl font-black tracking-tighter group-hover:scale-105 transition-transform duration-700">
            {project.title.substring(0, 2).toUpperCase()}
          </div>
        )}
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-6 h-0.5 bg-violet-600 rounded-full"></span>
          <span className="text-[10px] font-extrabold text-violet-600 uppercase tracking-widest">{project.subtitle || 'Flutter App'}</span>
        </div>
        <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">{project.title}</h3>
        <p className="text-slate-500 mt-2 leading-relaxed text-sm font-medium line-clamp-3">
          {project.description}
        </p>
        {project.tech && (
          <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
            {project.tech.map(t => (
              <span key={t} className="text-[9px] font-bold px-2 py-1 bg-slate-50 text-slate-500 rounded-md border border-slate-100">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article >
  )
}
