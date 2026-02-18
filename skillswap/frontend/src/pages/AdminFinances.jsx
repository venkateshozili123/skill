import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const AdminFinances = () => {
    const [stats, setStats] = useState({
        completedSessions: 0,
        platformRevenue: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFinanceStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/admin/stats', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(res.data.stats);
            } catch (err) {
                console.error("Failed to fetch finance stats", err);
            } finally {
                setLoading(false);
            }
        };
        fetchFinanceStats();
    }, []);

    const grossVolume = stats.completedSessions * 30; // Mock average session cost

    return (
        <DashboardLayout title="Platform Finances" role="Admin">
            <div className="space-y-10 animate-fade-in pb-20">
                {/* Revenue Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-gray-900 p-12 rounded-[4rem] text-white relative overflow-hidden flex flex-col justify-between h-80 shadow-2xl">
                        <div className="relative z-10">
                            <p className="text-xs font-black text-white/50 uppercase tracking-[0.3em] mb-4">Total Platform Profit</p>
                            <h3 className="text-7xl font-black tracking-tighter text-primary">${stats.platformRevenue.toFixed(2)}</h3>
                        </div>
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="px-6 py-3 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
                                <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-1">Commission Rate</p>
                                <p className="text-xl font-black">20% Flat</p>
                            </div>
                            <div className="px-6 py-3 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
                                <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-1">Total Payouts</p>
                                <p className="text-xl font-black">${(grossVolume - stats.platformRevenue).toFixed(2)}</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined absolute -right-12 -bottom-12 text-white/5 text-[300px] pointer-events-none transform -rotate-12">monitoring</span>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Gross Volume</p>
                                <h3 className="text-4xl font-black text-gray-900 tracking-tighter">${grossVolume.toFixed(2)}</h3>
                            </div>
                            <div className="size-16 bg-green-50 rounded-2xl flex items-center justify-center text-green-500 shadow-inner">
                                <span className="material-symbols-outlined text-4xl">payments</span>
                            </div>
                        </div>
                        <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Total Transactions</p>
                                <h3 className="text-4xl font-black text-gray-900 tracking-tighter">{stats.completedSessions}</h3>
                            </div>
                            <div className="size-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 shadow-inner">
                                <span className="material-symbols-outlined text-4xl">receipt_long</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Marketplace Fee Structure Side Note */}
                <div className="bg-primary/5 p-12 rounded-[3.5rem] border border-primary/10 flex flex-col md:flex-row items-center gap-10">
                    <div className="size-20 bg-white rounded-[2rem] flex items-center justify-center text-primary shadow-xl shadow-primary/10 shrink-0">
                        <span className="material-symbols-outlined text-4xl">account_balance</span>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h4 className="text-2xl font-black text-primary tracking-tight mb-2">Platform Economics</h4>
                        <p className="text-primary/70 font-medium leading-relaxed max-w-2xl">
                            SkillSwap retains a 20% commission on every peer-mentorship session held.
                            These funds are used for server maintenance, student-builder incentives, and platform growth.
                        </p>
                    </div>
                    <button className="px-10 py-5 bg-primary text-white font-black rounded-[2rem] shadow-xl shadow-primary/20 hover:scale-105 transition-all text-xs uppercase tracking-widest shrink-0">
                        Download Report
                    </button>
                </div>

                {/* Mock Payouts Table */}
                <div className="bg-white rounded-[3rem] border border-gray-50 overflow-hidden shadow-sm">
                    <div className="p-10 border-b border-gray-50">
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Recent Payout Dispersals</h3>
                    </div>
                    <div className="p-20 flex flex-col items-center text-center">
                        <div className="size-20 bg-gray-50 rounded-[2rem] flex items-center justify-center text-gray-300 mb-6">
                            <span className="material-symbols-outlined text-4xl">inventory_2</span>
                        </div>
                        <h4 className="text-xl font-black text-gray-900 tracking-tight">No record found</h4>
                        <p className="text-sm text-gray-500 font-medium italic">Payout records will appear here after the first billing cycle completes.</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminFinances;
