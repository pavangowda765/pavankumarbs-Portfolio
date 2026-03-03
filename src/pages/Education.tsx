import React from 'react'

export default function Education() {
    const steps = [
        {
            type: "Education",
            title: "Diploma in Computer Science",
            school: "(D V S Polytechnic - Shivamogga)",
            period: "2023 - 2024",
            status: "Completed",
            pillClass: "bg-orange-50 text-orange-600 border-orange-100",
            dotClass: "bg-slate-200 border-slate-300",
            description: "Focused on core computing fundamentals, networking, and basic programming paradigms."
        },
        {
            type: "Degree",
            title: "BCA (Bachelor of Computer Applications)",
            school: "(Government First Grade College - Shivamogga)",
            period: "2026 - 2027",
            status: "In Progress",
            pillClass: "bg-pink-50 text-pink-600 border-pink-100",
            dotClass: "bg-slate-200 border-slate-300",
            description: "Advanced application development, database management, and modern web technologies."
        },
        {
            type: "Masters",
            title: "MCA (Master of Computer Applications)",
            school: "TBD",
            period: "Future",
            status: "Loading",
            pillClass: "bg-blue-50 text-blue-600 border-blue-100",
            dotClass: "bg-slate-200 border-slate-300",
            description: "Specialized software engineering, cloud architecture, and artificial intelligence exploration."
        }
    ]

    return (
        <section className="py-12 bg-[#f8fafc]">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Education Map</h2>
                    <p className="mt-4 text-slate-500 max-w-2xl mx-auto text-lg">
                        A visual roadmap of my academic journey and technical specialization.
                    </p>
                </div>

                <div className="relative">
                    {/* Central Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 -translate-x-1/2" />

                    <div className="space-y-24 relative">
                        {steps.map((step, idx) => {
                            const isLeft = idx % 2 === 0;
                            return (
                                <div key={idx} className={`flex flex-col md:flex-row items-center justify-center w-full`}>

                                    {/* Node (Dot) */}
                                    <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-white border-2 border-slate-300 z-10 -translate-x-1/2 flex items-center justify-center">
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                                    </div>

                                    {/* Wrapper for Card to handle desktop layout */}
                                    <div className={`flex w-full items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* The Card */}
                                        <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}>
                                            <div className="relative p-7 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">

                                                {/* Connecting line (Desktop only) */}
                                                <div className={`hidden md:block absolute top-1/2 w-12 h-[2px] bg-slate-200 -translate-y-1/2 ${isLeft ? '-right-12' : '-left-12'}`} />

                                                <div className="flex items-start justify-between mb-4">
                                                    <span className="text-xs font-bold text-slate-400 font-mono tracking-wider">
                                                        {step.period}
                                                    </span>
                                                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border ${step.pillClass}`}>
                                                        {step.type}
                                                    </span>
                                                </div>

                                                <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                                                    {step.title}
                                                </h3>
                                                <p className="text-violet-600 font-bold text-sm mt-1 mb-4">
                                                    {step.school}
                                                </p>

                                                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                                    {step.description}
                                                </p>

                                                {step.status === "Loading" && (
                                                    <div className="flex items-center gap-3 py-2 px-3 bg-slate-50 rounded-lg inline-flex">
                                                        <span className="flex h-2 w-2">
                                                            <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-blue-400 opacity-75"></span>
                                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                                        </span>
                                                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-tighter">System Loading...</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
