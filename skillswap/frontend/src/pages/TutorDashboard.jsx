import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const TutorDashboard = () => {
    const [stats, setStats] = useState({
        earnings: 0,
        totalHours: 0,
        totalSessions: 0,
        pendingRequests: 0,
        verificationStatus: 'pending'
    });
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const [statsRes, sessionsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/tutors/stats', {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get('http://localhost:5000/api/sessions/my-sessions', {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);

                setStats(statsRes.data.stats);
                // Filter only requested sessions for the requests list
                setRequests(sessionsRes.data.sessions.filter(s => s.status === 'requested'));
            } catch (err) {
                console.error("Failed to fetch tutor data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleAction = async (sessionId, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:5000/api/tutors/session-status', {
                sessionId,
                status
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Update local state
            setRequests(prev => prev.filter(r => r._id !== sessionId));
            // Update stats
            if (status === 'scheduled') {
                setStats(prev => ({ ...prev, pendingRequests: prev.pendingRequests - 1 }));
            }
        } catch (err) {
            console.error("Failed to update status", err);
        }
    };

    return (
        <DashboardLayout title="Tutor Portal" role="Tutor">
            <div className="space-y-8 animate-fade-in">
                {/* Verification Banner */}
                {stats.verificationStatus === 'pending' && (
                    <div className="bg-amber-50 border border-amber-100 p-6 rounded-[2rem] flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="size-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
                                <span className="material-symbols-outlined">pending</span>
                            </div>
                            <div>
                                <h4 className="font-black text-amber-900 tracking-tight">Verification Pending</h4>
                                <p className="text-sm text-amber-700 font-medium">An admin is reviewing your profile. You can still accept requests!</p>
                            </div>
                        </div>
                        <button className="px-6 py-2 bg-amber-600 text-white font-black rounded-xl text-xs hover:bg-amber-700 transition-all">
                            Complete Profile
                        </button>
                    </div>
                )}

                {/* Growth Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Total Earnings</p>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tighter">${stats.earnings}</h3>
                        <div className="mt-4 flex items-center gap-2 text-green-500 font-bold text-xs">
                            <span className="material-symbols-outlined text-sm">trending_up</span>
                            <span>+12.5%</span>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Hours Taught</p>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tighter">{stats.totalHours}h</h3>
                        <p className="mt-4 text-xs text-gray-400 font-medium tracking-tight">Across {stats.totalSessions} sessions</p>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Pending Requests</p>
                        <h3 className="text-3xl font-black text-primary tracking-tighter">{requests.length}</h3>
                        <p className="mt-4 text-xs text-gray-400 font-medium tracking-tight whitespace-nowrap overflow-hidden text-ellipsis">Action required today</p>
                    </div>
                    <div className="bg-primary p-8 rounded-[2.5rem] shadow-xl shadow-primary/20 text-white relative overflow-hidden">
                        <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-2">Avg Rating</p>
                        <h3 className="text-3xl font-black tracking-tighter">4.9</h3>
                        <p className="mt-4 text-xs text-white/80 font-medium tracking-tight">Top 5% of Tutors</p>
                        <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/10 text-8xl">grade</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Incoming Requests */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-black text-gray-900 tracking-tight">Incoming Requests</h3>
                            <button className="text-sm font-black text-primary hover:underline">View History</button>
                        </div>

                        {requests.length > 0 ? (
                            <div className="space-y-4">
                                {requests.map(req => (
                                    <div key={req._id} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="size-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 font-black text-xl border border-gray-100">
                                                L
                                            </div>
                                            <div>
                                                <h4 className="font-black text-gray-900 tracking-tight">Request from Learner</h4>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                                                        {new Date(req.date).toLocaleDateString()}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                                        <span className="material-symbols-outlined text-xs">schedule</span>
                                                        {new Date(req.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => handleAction(req._id, 'rejected')}
                                                className="size-11 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <span className="material-symbols-outlined">close</span>
                                            </button>
                                            <button
                                                onClick={() => handleAction(req._id, 'scheduled')}
                                                className="px-6 py-3 bg-gray-900 text-white font-black rounded-xl text-xs hover:bg-primary hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95"
                                            >
                                                Accept Session
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 flex flex-col items-center text-center">
                                <div className="size-20 bg-gray-50 rounded-[2rem] flex items-center justify-center text-gray-300 mb-6">
                                    <span className="material-symbols-outlined text-4xl">inbox</span>
                                </div>
                                <h4 className="text-xl font-black text-gray-900 tracking-tight mb-2">No new requests</h4>
                                <p className="text-sm text-gray-500 max-w-xs font-medium italic">"When your profile is complete, students will find you."</p>
                            </div>
                        )}
                    </div>

                    {/* Quick Availability */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Availability</h3>
                        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm space-y-6">
                            <div className="space-y-4">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                                    <div key={day} className="flex items-center justify-between">
                                        <span className="font-bold text-gray-900 text-sm">{day}</span>
                                        <div className="flex gap-2">
                                            <span className="px-3 py-1 bg-gray-50 rounded-lg text-[10px] font-black text-gray-400 border border-gray-100">09:00 - 12:00</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-4 bg-gray-50 text-gray-400 font-black rounded-2xl border border-gray-100 text-xs hover:bg-gray-100 hover:text-gray-900 transition-all">
                                Modify Weekly Schedule
                            </button>
                        </div>

                        {/* Payout Tip */}
                        <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden">
                            <h4 className="font-black text-lg mb-2 tracking-tight">Next Payout</h4>
                            <p className="text-3xl font-black text-primary tracking-tighter">$120.00</p>
                            <p className="text-xs text-gray-400 mt-4 font-medium">Auto-deposit on Friday, Feb 20</p>
                            <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/5 text-8xl">account_balance_wallet</span>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default TutorDashboard;
