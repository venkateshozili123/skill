import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalLearners: 0,
        totalTutors: 0,
        totalSessions: 0,
        completedSessions: 0,
        platformRevenue: 0
    });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const [statsRes, usersRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/admin/stats', {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get('http://localhost:5000/api/admin/users', {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);

                setStats(statsRes.data.stats);
                setUsers(usersRes.data.users);
            } catch (err) {
                console.error("Failed to fetch admin data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleVerify = async (tutorId, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/admin/verify-tutor', {
                tutorId,
                status
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Refresh users list
            setUsers(prev => prev.map(u =>
                u._id === tutorId
                    ? { ...u, profile: { ...u.profile, verificationStatus: status } }
                    : u
            ));
        } catch (err) {
            console.error("Verification failed", err);
        }
    };

    return (
        <DashboardLayout title="Admin Control Center" role="Admin">
            <div className="space-y-10 animate-fade-in">
                {/* Platform Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm relative overflow-hidden group">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Platform Revenue</p>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tighter">${stats.platformRevenue.toFixed(2)}</h3>
                        <p className="mt-4 text-[10px] font-black text-primary uppercase tracking-widest">20% commission</p>
                        <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-gray-50 text-8xl group-hover:text-primary/5 transition-colors">account_balance</span>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Total Learners</p>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tighter">{stats.totalLearners}</h3>
                        <div className="mt-4 flex items-center gap-1">
                            <div className="size-2 rounded-full bg-green-500"></div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Users</span>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Total Tutors</p>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tighter">{stats.totalTutors}</h3>
                        <p className="mt-4 text-xs text-primary font-bold">{users.filter(u => u.role === 'tutor' && u.profile?.verificationStatus === 'pending').length} pending approval</p>
                    </div>
                    <div className="bg-gray-900 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2">Sessions Held</p>
                        <h3 className="text-3xl font-black tracking-tighter">{stats.totalSessions}</h3>
                        <p className="mt-4 text-xs text-white/60 font-medium">{stats.completedSessions} completed sessions</p>
                        <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/5 text-8xl">school</span>
                    </div>
                </div>

                {/* User Management Table */}
                <div className="bg-white rounded-[3rem] border border-gray-50 overflow-hidden shadow-sm">
                    <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">User Management</h3>
                            <p className="text-sm text-gray-500 font-medium mt-1">Manage and verify platform participants.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                                <input type="text" placeholder="Search users..." className="pl-12 pr-6 py-3 bg-white border border-gray-100 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-primary/10 transition-all w-64" />
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">User Details</th>
                                    <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
                                    <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status / verification</th>
                                    <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {users.map(user => (
                                    <tr key={user._id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="size-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black shadow-inner">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900 tracking-tight">{user.name}</p>
                                                    <p className="text-xs text-gray-500 font-medium">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-purple-100 text-purple-600' :
                                                    user.role === 'tutor' ? 'bg-blue-100 text-blue-600' :
                                                        'bg-gray-100 text-gray-500'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-10 py-6">
                                            {user.role === 'tutor' ? (
                                                <div className="flex items-center gap-2">
                                                    <span className={`size-2 rounded-full ${user.profile?.verificationStatus === 'verified' ? 'bg-green-500' :
                                                            user.profile?.verificationStatus === 'rejected' ? 'bg-red-500' : 'bg-amber-500'
                                                        }`}></span>
                                                    <span className="text-xs font-bold text-gray-600 capitalize">
                                                        {user.profile?.verificationStatus || 'N/A'}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-xs font-bold text-gray-300">N/A</span>
                                            )}
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            {user.role === 'tutor' && user.profile?.verificationStatus === 'pending' && (
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleVerify(user._id, 'rejected')}
                                                        className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                                                    >
                                                        Reject
                                                    </button>
                                                    <button
                                                        onClick={() => handleVerify(user._id, 'verified')}
                                                        className="px-4 py-2 bg-gray-900 text-white hover:bg-primary rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-gray-200 transition-all"
                                                    >
                                                        Approve
                                                    </button>
                                                </div>
                                            )}
                                            {user.role !== 'admin' && user.profile?.verificationStatus !== 'pending' && (
                                                <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined">more_horiz</span>
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Platform Settings & Revenue Breakdown Section - Mocked */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20">
                    <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8">
                            <span className="material-symbols-outlined text-green-100 text-6xl">payments</span>
                        </div>
                        <h4 className="text-xl font-black text-gray-900 tracking-tight mb-6">Financial Summary</h4>
                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-gray-50 pb-4">
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Gross Volume</p>
                                    <p className="text-2xl font-black text-gray-900">${(stats.completedSessions * 30).toFixed(2)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Commission (20%)</p>
                                    <p className="text-lg font-black text-primary">+${stats.platformRevenue.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center text-sm font-bold text-gray-500">
                                <span>Pending Payouts</span>
                                <span className="text-gray-900">$120.00</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary/5 p-10 rounded-[3rem] border border-primary/10 shadow-sm relative overflow-hidden">
                        <h4 className="text-xl font-black text-primary tracking-tight mb-6">System Logs</h4>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex gap-4 text-xs">
                                    <span className="text-primary/40 font-black">15:30</span>
                                    <p className="text-primary/80 font-medium">New tutor <span className="font-black text-primary">Alex Rivera</span> registered for verification.</p>
                                </div>
                            ))}
                        </div>
                        <button className="mt-8 text-xs font-black text-primary uppercase tracking-[0.2em] hover:underline">View All Logs</button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
