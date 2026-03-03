import React from 'react'

const SkillChip: React.FC<{ label: string; bg: string; text: string }> = ({ label, bg, text }) => (
  <span className={`px-4 py-2 rounded-xl ${bg} ${text} font-bold text-sm whitespace-nowrap`}>
    {label}
  </span>
)

const FactItem: React.FC<{ icon: string; label: string; value: string; isSpecial?: boolean }> = ({ icon, label, value, isSpecial }) => (
  <div className={`${isSpecial ? 'bg-violet-50 border-violet-100' : 'bg-white border-slate-100'} p-4 rounded-2xl border flex items-center gap-4 transition-all hover:shadow-md`}>
    <div className="text-2xl">{icon}</div>
    <div>
      <div className={`text-[10px] font-black uppercase tracking-widest ${isSpecial ? 'text-violet-400' : 'text-slate-400'}`}>{label}</div>
      <div className={`text-sm font-bold ${isSpecial ? 'text-violet-700' : 'text-slate-800'}`}>{value}</div>
    </div>
  </div>
)

export default function About() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start max-w-6xl mx-auto">

          {/* Left Column: Who I Am */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-8 italic">Who I Am</h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg font-medium">
                <p>
                  I'm a passionate <b className="text-slate-900">BCA (Bachelor of Computer Applications)</b> student at <b className="text-slate-900">Kuvempu University</b>, on track to graduate in <b className="text-slate-900">2026</b>. In just one year, I've gone from writing my first lines of code to building full-blown cross-platform apps that real people use. I thrive on turning ideas into polished digital products — fast, clean, and beautifully designed.
                </p>
                <p>
                  I craft <b className="text-slate-900">cross-platform mobile apps</b> with <b className="text-slate-900">Flutter & Dart</b> that run seamlessly on Android & iOS. I build sleek, high-performance websites using <b className="text-slate-900">HTML, CSS, JavaScript</b> and <b className="text-slate-900">React</b>. I design pixel-perfect UIs in <b className="text-slate-900">Figma</b> before writing a single line of code. On the backend, I connect everything with <b className="text-slate-900">Firebase, MongoDB, and Node.js</b>. Every day, I push myself to learn more — this portfolio is proof of that journey. 🚀
                </p>
              </div>
            </div>

            {/* Languages & Tools */}
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-800 italic">Languages & Tools I Work With</h3>
              <div className="flex flex-wrap gap-3">
                <SkillChip label="Flutter & Dart" bg="bg-indigo-50" text="text-indigo-600" />
                <SkillChip label="JavaScript" bg="bg-amber-50" text="text-amber-700" />
                <SkillChip label="HTML & CSS" bg="bg-emerald-50" text="text-emerald-700" />
                <SkillChip label="React / React Native" bg="bg-rose-50" text="text-rose-700" />
                <SkillChip label="Firebase" bg="bg-blue-50" text="text-blue-700" />
                <SkillChip label="Node.js" bg="bg-teal-50" text="text-teal-700" />
                <SkillChip label="MongoDB" bg="bg-orange-50" text="text-orange-700" />
                <SkillChip label="Figma" bg="bg-violet-50" text="text-violet-700" />
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-800 italic">My Interests</h3>
              <p className="text-slate-500 font-bold text-sm">
                Mobile App Development • Web Development • UI/UX Design • Figma • Open Source • Always Learning New Things 🚀
              </p>
            </div>
          </div>

          {/* Right Column: Quick Facts Sidebar */}
          <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                ⚡
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Quick Facts</h3>
            </div>

            <FactItem icon="🎓" label="Degree" value="BCA — Kuvempu University" />
            <FactItem icon="📅" label="Expected Graduation" value="2026 (In Progress)" />
            <FactItem icon="🚀" label="Experience" value="~1 Year & Growing" />
            <FactItem icon="💻" label="Focus" value="App & Web Dev" />
            <FactItem icon="🎨" label="Design Tool" value="Figma" />
            <FactItem icon="✨" label="Open To" value="Freelance & Internships" isSpecial />
          </div>

        </div>
      </div>
    </section>
  )
}
