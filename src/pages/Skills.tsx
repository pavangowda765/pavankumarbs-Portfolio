import React from 'react'

const SkillCard: React.FC<{ icon: string; title: string; skills: string[] }> = ({ icon, title, skills }) => (
    <div className="bg-white border border-slate-100 p-8 rounded-[32px] hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 group relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="flex items-center gap-5 mb-8">
            <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500">
                {icon}
            </div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight">{title}</h3>
        </div>
        <ul className="space-y-4">
            {skills.map((skill, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-500 font-bold group-hover:text-slate-700 transition-colors">
                    <span className="text-indigo-500 font-black">→</span>
                    {skill}
                </li>
            ))}
        </ul>
    </div>
)

export default function Skills() {
    return (
        <section className="py-24 bg-[#fbf7f5]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-6xl font-black text-slate-900 tracking-tighter uppercase mb-4">TECHNICAL SKILLS</h2>
                    <p className="text-slate-500 text-lg font-medium">Organized by specialization and technical domains.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <SkillCard
                        icon="⚡"
                        title="Programming Languages"
                        skills={["JavaScript (ES6+)", "Python (Basic)", "Dart (Flutter)"]}
                    />
                    <SkillCard
                        icon="📱"
                        title="App Development"
                        skills={["Flutter (Hybrid App)", "Material Design", "State Management"]}
                    />
                    <SkillCard
                        icon="🌐"
                        title="Web Technologies"
                        skills={["HTML5 & CSS3", "Responsive Design", "Tailwind CSS"]}
                    />
                    <SkillCard
                        icon="🤖"
                        title="AI Controllers"
                        skills={["Prompt Engineering", "AI Tool Integration", "AI-Driven Development", "Custom GPTs & Automation"]}
                    />
                    <SkillCard
                        icon="🛠️"
                        title="Tools & Platforms"
                        skills={["Git & GitHub", "VS Code", "Android Studio", "Figma"]}
                    />
                    <SkillCard
                        icon="📊"
                        title="Database"
                        skills={["Firebase Console", "MySQL", "MongoDB", "SQL Queries & Joins", "PHPMyAdmin"]}
                    />
                    <SkillCard
                        icon="💡"
                        title="Core Concepts"
                        skills={["Object Oriented Programming", "Problem Solving", "Full Stack Development", "UI/UX Principles"]}
                    />
                </div>
            </div>
        </section>
    )
}
