import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const LearnerDashboard = () => {
    const userName = localStorage.getItem('name') || 'Learner';
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/sessions/my-sessions', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setSessions(res.data.sessions || []);
            } catch (err) {
                console.error("Failed to fetch sessions", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSessions();
    }, []);

    return (
        <DashboardLayout title={`Welcome, ${userName}`} role="Learner">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Link to="/progress" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <span className="material-symbols-outlined">history_edu</span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium tracking-tight">Hours Learned</p>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">0 hrs</h3>
                        </div>
                    </div>
                </Link>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                            <span className="material-symbols-outlined">verified</span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium tracking-tight">Completed Sessions</p>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">0</h3>
                        </div>
                    </div>
                </div>
                <Link to="/schedule" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all">
                            <span className="material-symbols-outlined">schedule</span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium tracking-tight">Upcoming</p>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">0</h3>
                        </div>
                    </div>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Active Skills */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-gray-900 tracking-tight">My Skills</h3>
                            <button className="text-primary text-sm font-bold hover:underline">Add New</button>
                        </div>
                        <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                            <div className="size-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                                <span className="material-symbols-outlined text-4xl">inventory_2</span>
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">No active skills yet</h4>
                            <p className="text-sm text-gray-500 max-w-xs">Start your first lesson to track your progress here.</p>
                        </div>
                    </section>

                    {/* Recommended Tutors */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-gray-900 tracking-tight">Find a Tutor</h3>
                            <Link to="/find-tutors" className="text-primary text-sm font-bold hover:underline">Browse All</Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-70 grayscale pointer-events-none">
                            {[1, 2].map((i) => (
                                <div key={i} className="bg-white p-4 rounded-2xl border border-dashed border-gray-200 flex gap-4">
                                    <div className="size-16 rounded-xl bg-gray-100 shrink-0"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                                        <div className="h-3 bg-gray-100 rounded-full w-full"></div>
                                        <div className="flex gap-2">
                                            <div className="h-4 bg-gray-100 rounded w-8"></div>
                                            <div className="h-4 bg-gray-100 rounded w-12"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center mt-6 text-sm text-gray-500 font-medium">Connect with mentors to see personalized recommendations.</p>
                    </section>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-8 tracking-tight">Upcoming Sessions</h3>
                        {sessions.length > 0 ? (
                            <div className="space-y-4">
                                {sessions.map((session) => (
                                    <div key={session._id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-lg transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black">
                                                {session.tutorName?.charAt(0)}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-black text-gray-900 truncate">{session.tutorName}</p>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                                                    {new Date(session.date).toLocaleDateString()} @ {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                            <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">video_chat</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center text-center py-6">
                                <div className="size-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4">
                                    <span className="material-symbols-outlined text-3xl">event_busy</span>
                                </div>
                                <p className="text-sm text-gray-900 font-bold mb-1">No sessions today</p>
                                <p className="text-xs text-gray-500 mb-6">Your scheduled classes will appear here.</p>
                                <Link to="/find-tutors" className="w-full py-3 bg-primary/10 text-primary rounded-xl font-bold text-sm hover:bg-primary/20 transition-all text-center">
                                    Schedule a Session
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* CTA */}
                    <div className="bg-gray-900 p-8 rounded-3xl text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 size-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all"></div>
                        <div className="relative z-10">
                            <h3 className="font-black text-xl mb-2 tracking-tight italic">Level Up?</h3>
                            <p className="text-sm text-gray-400 mb-6 font-medium">Apply to become a tutor and share your expertise with the world.</p>
                            <button className="bg-white text-gray-900 px-6 py-2.5 rounded-xl text-xs font-black hover:scale-105 active:scale-95 transition-all">
                                Start Teaching
                            </button>
                        </div>
                        <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-white/5 text-[120px] pointer-events-none transform -rotate-12">auto_awesome</span>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default LearnerDashboard;
