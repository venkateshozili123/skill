import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display bg-white selection:bg-primary/20">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap bg-white/70 backdrop-blur-xl px-6 md:px-12 lg:px-32 py-4 transition-all duration-300">
                <div className="flex items-center gap-2.5 group cursor-pointer">
                    <div className="size-10 flex items-center justify-center bg-primary rounded-2xl text-white shadow-lg shadow-primary/30 group-hover:rotate-12 transition-transform duration-300">
                        <span className="material-symbols-outlined text-2xl font-bold">school</span>
                    </div>
                    <h2 className="text-[#0e121b] text-2xl font-black tracking-tight group-hover:text-primary transition-colors">SkillSwap</h2>
                </div>

                <nav className="hidden lg:flex flex-1 justify-center gap-10">
                    {['How it Works', 'Browse Tutors', 'Pricing'].map((item) => (
                        <a
                            key={item}
                            className="text-gray-500 hover:text-primary text-sm font-bold tracking-tight transition-all relative group"
                            href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <Link
                        to="/login"
                        className="hidden sm:flex px-6 py-2.5 text-gray-900 text-sm font-bold hover:bg-gray-50 rounded-xl transition-all"
                    >
                        Log In
                    </Link>
                    <Link
                        to="/register"
                        className="flex px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-xl shadow-[0_8px_20px_-6px_rgba(36,99,235,0.4)] hover:shadow-[0_12px_24px_-6px_rgba(36,99,235,0.5)] active:scale-95 transition-all"
                    >
                        Get Started
                    </Link>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="px-6 md:px-12 lg:px-32 py-12 md:py-24 lg:py-32 overflow-hidden">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="flex flex-col gap-10 order-2 lg:order-1 text-center lg:text-left">
                            <div className="flex flex-col gap-6">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest w-fit mx-auto lg:mx-0">
                                    <span className="material-symbols-outlined text-sm font-bold">rocket_launch</span>
                                    The future of learning
                                </div>
                                <h1 className="text-gray-900 text-5xl md:text-7xl font-black leading-[1.05] tracking-tight">
                                    Unlock your potential with <span className="text-primary italic">peer</span> mentors.
                                </h1>
                                <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                                    Expert-led personalized 1-on-1 sessions designed to help you master any skill faster than ever before.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    to="/register"
                                    className="px-10 py-4 bg-gray-900 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-gray-400 hover:bg-gray-800 hover:-translate-y-1 active:translate-y-0 transition-all text-center"
                                >
                                    Join Community
                                </Link>
                                <button className="px-10 py-4 border-2 border-gray-100 text-gray-900 text-lg font-bold rounded-2xl hover:bg-gray-50 hover:border-gray-200 transition-all flex items-center justify-center gap-2 group">
                                    Watch Video
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">play_circle</span>
                                </button>
                            </div>

                            <div className="flex items-center gap-6 justify-center lg:justify-start pt-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className={`size-11 rounded-full border-4 border-white ${['bg-blue-100', 'bg-green-100', 'bg-orange-100', 'bg-purple-100'][i - 1]} flex items-center justify-center`}>
                                            <span className="material-symbols-outlined text-gray-400 text-sm">person</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm font-bold text-gray-500">
                                    Trusted by <span className="text-gray-900 underline decoration-primary decoration-2 underline-offset-4">10,000+</span> learners
                                </p>
                            </div>
                        </div>

                        {/* Interactive Hero Asset */}
                        <div className="order-1 lg:order-2 relative px-4 sm:px-0">
                            <div className="absolute -top-20 -right-20 size-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
                            <div className="absolute -bottom-10 -left-10 size-[300px] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>

                            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square bg-white rounded-[2.5rem] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.1)] border border-gray-100 p-4 sm:p-6 overflow-hidden group">
                                <div className="w-full h-full rounded-3xl bg-gray-50 border border-gray-100 overflow-hidden relative">
                                    {/* Mock UI for Visual Impact */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/5"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
                                        <span className="material-symbols-outlined text-8xl text-primary/20 animate-bounce">rocket</span>
                                        <div className="h-2 w-32 bg-gray-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary w-2/3"></div>
                                        </div>
                                    </div>

                                    {/* Floating Badges */}
                                    <div className="absolute top-10 right-10 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-4 animate-[bounce_4s_infinite] border border-gray-50">
                                        <div className="size-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                                            <span className="material-symbols-outlined">payments</span>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-tighter">Earnings</p>
                                            <p className="text-lg font-black text-gray-900">$2,400</p>
                                        </div>
                                    </div>

                                    <div className="absolute bottom-10 left-10 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-4 animate-[bounce_5s_infinite] border border-gray-50">
                                        <div className="size-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                                            <span className="material-symbols-outlined">star</span>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-tighter">Rating</p>
                                            <p className="text-lg font-black text-gray-900">4.9/5</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features / Why Us */}
                <section className="px-6 md:px-12 lg:px-32 py-24 bg-gray-50/50" id="how-it-works">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto mb-20 gap-4 flex flex-col">
                            <h2 className="text-primary text-sm font-black uppercase tracking-[0.3em]">The Platform</h2>
                            <h3 className="text-gray-900 text-4xl md:text-5xl font-black tracking-tight">Everything you need to grow.</h3>
                            <p className="text-gray-500 text-lg font-medium leading-relaxed">A seamless ecosystem built for mentors and learners to collaborate, share knowledge, and achieve goals together.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {[
                                { title: 'Choose Expert', icon: 'person_search', desc: 'Browse our community of verified mentors categorized by skills and expertise.', color: 'bg-blue-500' },
                                { title: 'Book Session', icon: 'event_available', desc: 'Seamlessly schedule sessions that fit your busy life via our integrated calendar.', color: 'bg-primary' },
                                { title: 'Learn 1-on-1', icon: 'co_present', desc: 'Get undivided attention and personalized guidance tailored to your learning style.', color: 'bg-indigo-600' }
                            ].map((feat, i) => (
                                <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-500 flex flex-col gap-6 group">
                                    <div className={`size-16 ${feat.color} text-white rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform`}>
                                        <span className="material-symbols-outlined text-3xl font-bold">{feat.icon}</span>
                                    </div>
                                    <h4 className="text-2xl font-black text-gray-900 tracking-tight">{feat.title}</h4>
                                    <p className="text-gray-500 font-medium leading-relaxed">{feat.desc}</p>
                                    <div className="mt-auto flex items-center gap-2 text-primary font-black text-sm uppercase tracking-widest group-hover:gap-4 transition-all cursor-pointer">
                                        Learn More
                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="px-6 md:px-12 lg:px-32 py-24">
                    <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-primary/20">
                        <div className="absolute top-0 right-0 size-96 bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 size-96 bg-black/10 rounded-full blur-[100px] pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col items-center gap-8">
                            <h2 className="text-white text-4xl md:text-6xl font-black tracking-tight max-w-2xl leading-[1.1]">
                                Ready to start your <span className="opacity-60">journey?</span>
                            </h2>
                            <p className="text-white/80 text-lg md:text-xl font-medium max-w-xl">
                                Join our global network of learners and mentors today. Registration is free and takes less than 2 minutes.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
                                <Link to="/register" className="px-10 py-5 bg-white text-primary text-lg font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/10">
                                    Get Started Now
                                </Link>
                                <button className="px-10 py-5 bg-black/20 text-white text-lg font-black rounded-2xl hover:bg-black/30 transition-all border border-white/10">
                                    Talk to Success
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="px-6 md:px-12 lg:px-32 py-12 md:py-20 border-t border-gray-50 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-3">
                        <div className="size-8 bg-primary rounded-xl flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-lg font-bold">school</span>
                        </div>
                        <h2 className="text-gray-900 text-xl font-black tracking-tight">SkillSwap</h2>
                    </div>

                    <p className="text-gray-400 text-sm font-medium">© 2026 SkillSwap Team. Built for the community.</p>

                    <div className="flex items-center gap-8">
                        {['Privacy', 'Terms', 'Support'].map(item => (
                            <a key={item} href="#" className="text-gray-400 hover:text-gray-900 text-sm font-bold transition-colors">{item}</a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
