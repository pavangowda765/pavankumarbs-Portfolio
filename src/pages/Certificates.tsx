import React from 'react'

const CertificateCard: React.FC<{ icon: string; title: string; org: string; date: string; description: string; color: string; borderColor: string; bgGradient: string }> = ({ icon, title, org, date, description, color, borderColor, bgGradient }) => (
    <div className={`bg-white border ${borderColor} p-8 rounded-[32px] hover:shadow-2xl transition-all duration-500 group relative overflow-hidden`}>
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${bgGradient}`} />
        <div className="flex items-start justify-between mb-8">
            <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500">
                {icon}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border bg-slate-50 ${color}`}>
                Certificate
            </span>
        </div>
        <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">{title}</h3>
        <p className={`text-sm font-bold mb-4 ${color.replace('text-', 'text-opacity-80 text-')}`}>{org}</p>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">{description}</p>
        {date && (
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                <span className="text-xs font-bold text-slate-400 font-mono tracking-wider">
                    {date}
                </span>
            </div>
        )}
    </div>
)

export default function Certificates() {
    return (
        <section className="py-24 bg-[#f8fafc]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-100 rounded-full mb-6">
                        <span className="text-amber-500">🏆</span>
                        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Achievements</span>
                    </div>
                    <h2 className="text-6xl font-black text-slate-900 tracking-tighter uppercase mb-4">CERTIFICATES</h2>
                    <p className="text-slate-500 text-lg font-medium">Proof of learning — every certificate is a milestone 🚀</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <CertificateCard
                        icon="🏅"
                        title="Cloud Computing"
                        org="Infosys Springboard"
                        date="2023"
                        description="Architecting scalable cloud solutions, managing distributed systems, and implementing best practices for modern cloud infrastructure."
                        color="text-indigo-600"
                        borderColor="hover:border-indigo-100"
                        bgGradient="from-indigo-500 to-purple-500"
                    />
                    <CertificateCard
                        icon="🏅"
                        title="Mobile App Development using Flutter"
                        org="Infosys Springboard"
                        date="2025"
                        description="Mastering cross-platform mobile architecture, state management, and native integrations to build high-performance, beautiful applications."
                        color="text-emerald-600"
                        borderColor="hover:border-emerald-100"
                        bgGradient="from-emerald-500 to-teal-500"
                    />
                    <CertificateCard
                        icon="🏅"
                        title="Data Structure"
                        org="Coursera"
                        date="2025"
                        description="Deep dive into algorithmic complexity, advanced data structures, and efficient problem-solving patterns for scalable software development."
                        color="text-amber-600"
                        borderColor="hover:border-amber-100"
                        bgGradient="from-amber-500 to-orange-500"
                    />
                </div>
            </div>
        </section>
    )
}
