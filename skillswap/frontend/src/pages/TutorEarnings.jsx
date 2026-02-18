import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const TutorEarnings = () => {
    const [stats, setStats] = useState({ earnings: 0, totalHours: 0 });
    const [sessions, setSessions] = useState([]);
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
                setSessions(sessionsRes.data.sessions.filter(s => s.status === 'completed'));
            } catch (err) {
                console.error("Failed to fetch earnings", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <DashboardLayout title="Earnings Overview" role="Tutor">
            <div className="space-y-10 animate-fade-in">
                {/* Balance Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 bg-gray-900 p-10 rounded-[3rem] text-white relative overflow-hidden flex flex-col justify-between h-64 shadow-2xl shadow-gray-200">
                        <div className="relative z-10">
                            <p className="text-xs font-black text-white/50 uppercase tracking-[0.3em] mb-4">Available Balance</p>
                            <h3 className="text-6xl font-black tracking-tighter">${stats.earnings.toFixed(2)}</h3>
                        </div>
                        <div className="relative z-10 flex items-center gap-6">
                            <button className="px-8 py-4 bg-primary text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-all text-xs uppercase tracking-widest shadow-xl shadow-primary/20">
                                Withdraw Funds
                            </button>
                            <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Next Payout: Friday, Feb 20</p>
                        </div>
                        <span className="material-symbols-outlined absolute -right-10 -bottom-10 text-white/5 text-[240px] pointer-events-none transform -rotate-12">account_balance_wallet</span>
                    </div>

                    <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm flex flex-col justify-between h-64">
                        <div>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Commission (20%)</p>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-bold text-gray-500">Gross Lifetime</span>
                                    <span className="text-lg font-black text-gray-900">${(stats.earnings / 0.8).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-bold text-gray-500">Platform Fee</span>
                                    <span className="text-lg font-black text-red-500">-${(stats.earnings * 0.25).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                        <div className="pt-6 border-t border-gray-50 flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest">
                            <span className="material-symbols-outlined text-xs">info</span>
                            View Fee Structure
                        </div>
                    </div>
                </div>

                {/* Transaction History */}
                <div className="bg-white rounded-[3rem] border border-gray-50 overflow-hidden shadow-sm">
                    <div className="p-10 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Recent Payouts</h3>
                        <div className="size-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400">
                            <span className="material-symbols-outlined">filter_list</span>
                        </div>
                    </div>

                    {sessions.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50">
                                    <tr>
                                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Source / Description</th>
                                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Date</th>
                                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {sessions.map(s => (
                                        <tr key={s._id} className="hover:bg-gray-50/20 transition-all">
                                            <td className="px-10 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="size-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                                                        <span className="material-symbols-outlined text-sm">payments</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-gray-900 text-sm tracking-tight">Mentorship Session</p>
                                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Ref: {s._id.slice(-6)}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-6 text-center text-sm font-bold text-gray-500">
                                                {new Date(s.date).toLocaleDateString()}
                                            </td>
                                            <td className="px-10 py-6 text-right">
                                                <p className="text-lg font-black text-gray-900">+${(stats.earnings / Math.max(sessions.length, 1)).toFixed(2)}</p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="p-20 text-center flex flex-col items-center">
                            <div className="size-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-6">
                                <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
                            </div>
                            <h4 className="font-black text-gray-900">No earnings history yet.</h4>
                            <p className="text-sm text-gray-500 mt-1 font-medium">Complete sessions to see your earnings here.</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default TutorEarnings;
