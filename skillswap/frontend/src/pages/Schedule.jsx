import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const Schedule = () => {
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
        <DashboardLayout title="My Schedule" role="Learner">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-10">
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Upcoming Classes</h3>
                    <Link to="/find-tutors" className="px-6 py-3 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined">add</span>
                        New Session
                    </Link>
                </div>

                {sessions.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                        {sessions.map((session) => (
                            <div key={session._id} className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-xl shadow-gray-200/10 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-primary/20 transition-all duration-300">
                                <div className="flex items-center gap-6">
                                    <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-2xl shadow-inner group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                        {session.tutorName?.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-gray-900 tracking-tight">{session.tutorName}</h4>
                                        <p className="text-gray-500 font-medium">Peer Mentorship Session</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-center md:text-right">
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Date & Time</p>
                                        <p className="text-lg font-black text-gray-900">
                                            {new Date(session.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                        </p>
                                        <p className="text-sm font-bold text-primary">
                                            {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                    <div className="size-px h-12 bg-gray-100 hidden md:block"></div>
                                    <button className="px-8 py-4 bg-gray-900 text-white font-black rounded-2xl hover:bg-primary hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95 flex items-center gap-2">
                                        <span className="material-symbols-outlined">video_chat</span>
                                        Join Class
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center min-h-[40vh] text-center bg-white rounded-[3rem] border border-dashed border-gray-200 p-12">
                        <div className="size-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center text-gray-300 mb-8">
                            <span className="material-symbols-outlined text-5xl">calendar_month</span>
                        </div>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Build your schedule</h3>
                        <p className="text-gray-500 max-w-xs font-medium italic">"An investment in knowledge pays the best interest."</p>
                        <Link to="/find-tutors" className="mt-8 px-10 py-5 bg-primary text-white font-black rounded-[2rem] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                            Book Your First Class
                        </Link>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default Schedule;
