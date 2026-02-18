import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const TutorRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/sessions/my-sessions', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setRequests(res.data.sessions.filter(s => s.status === 'requested'));
            } catch (err) {
                console.error("Failed to fetch requests", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRequests();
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
            setRequests(prev => prev.filter(r => r._id !== sessionId));
        } catch (err) {
            console.error("Failed to update request", err);
        }
    };

    return (
        <DashboardLayout title="Session Requests" role="Tutor">
            <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Manage Requests</h3>
                        <p className="text-gray-500 font-medium">Approve or reschedule incoming peer mentorship requests.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2].map(i => (
                            <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-50 animate-pulse h-32"></div>
                        ))}
                    </div>
                ) : requests.length > 0 ? (
                    <div className="space-y-4">
                        {requests.map(req => (
                            <div key={req._id} className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 group hover:shadow-xl transition-all duration-500">
                                <div className="flex items-center gap-6">
                                    <div className="size-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black text-2xl border border-primary/10">
                                        L
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-gray-900 tracking-tight">Mentorship Request</h4>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                                <span className="material-symbols-outlined text-sm">calendar_today</span>
                                                {new Date(req.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                            </span>
                                            <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                                <span className="material-symbols-outlined text-sm">schedule</span>
                                                {new Date(req.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <button
                                        onClick={() => handleAction(req._id, 'rejected')}
                                        className="flex-1 md:flex-none px-6 py-4 bg-gray-50 text-gray-400 font-black rounded-2xl border border-gray-100 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all text-xs uppercase tracking-widest"
                                    >
                                        Reject
                                    </button>
                                    <button
                                        onClick={() => handleAction(req._id, 'scheduled')}
                                        className="flex-2 md:flex-none px-10 py-4 bg-gray-900 text-white font-black rounded-2xl hover:bg-primary shadow-xl shadow-gray-200 hover:shadow-primary/30 transition-all active:scale-95 text-xs uppercase tracking-widest"
                                    >
                                        Accept Request
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-24 rounded-[3rem] border border-dashed border-gray-200 flex flex-col items-center text-center">
                        <div className="size-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center text-gray-300 mb-8">
                            <span className="material-symbols-outlined text-5xl">pending_actions</span>
                        </div>
                        <h4 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Inbox is empty</h4>
                        <p className="text-gray-500 max-w-xs font-medium italic">"Great things take time. Keep your profile active to attract more requests."</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default TutorRequests;
