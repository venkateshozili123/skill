import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const AdminVerifications = () => {
    const [tutors, setTutors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPendingTutors = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/admin/users', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                // Filter only tutors with pending verification
                setTutors(res.data.users.filter(u => u.role === 'tutor' && u.profile?.verificationStatus === 'pending'));
            } catch (err) {
                console.error("Failed to fetch pending tutors", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPendingTutors();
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
            setTutors(prev => prev.filter(t => t._id !== tutorId));
        } catch (err) {
            console.error("Verification update failed", err);
            alert("Action failed. Please try again.");
        }
    };

    return (
        <DashboardLayout title="Expert Verification" role="Admin">
            <div className="space-y-8 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Pending Approval</h3>
                        <p className="text-gray-500 font-medium">Verify credentials for new expert accounts.</p>
                    </div>
                    <div className="bg-amber-50 px-6 py-2 rounded-xl flex items-center gap-3">
                        <span className="size-2 rounded-full bg-amber-500 animate-pulse"></span>
                        <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest">{tutors.length} Total Pending</span>
                    </div>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2].map(i => (
                            <div key={i} className="bg-white p-10 rounded-[3rem] border border-gray-50 animate-pulse h-48"></div>
                        ))}
                    </div>
                ) : tutors.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {tutors.map(tutor => (
                            <div key={tutor._id} className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm hover:shadow-xl transition-all duration-500 group">
                                <div className="flex flex-col md:flex-row gap-10">
                                    <div className="size-24 rounded-[2rem] bg-primary/5 flex items-center justify-center text-primary font-black text-4xl border border-primary/10 shadow-inner shrink-0 self-start">
                                        {tutor.name.charAt(0)}
                                    </div>
                                    <div className="flex-1 space-y-6">
                                        <div className="flex flex-col md:flex-row justify-between gap-4">
                                            <div>
                                                <h4 className="text-2xl font-black text-gray-900 tracking-tight">{tutor.name}</h4>
                                                <p className="text-gray-400 font-medium">{tutor.email}</p>
                                            </div>
                                            <div className="flex items-center gap-3 h-fit">
                                                <button
                                                    onClick={() => handleVerify(tutor._id, 'rejected')}
                                                    className="px-8 py-4 bg-gray-50 text-gray-400 border border-gray-100 font-black rounded-2xl hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all text-xs uppercase tracking-widest"
                                                >
                                                    Reject
                                                </button>
                                                <button
                                                    onClick={() => handleVerify(tutor._id, 'verified')}
                                                    className="px-10 py-4 bg-gray-900 text-white font-black rounded-2xl shadow-xl shadow-gray-200 hover:bg-primary hover:shadow-primary/30 transition-all active:scale-95 text-xs uppercase tracking-widest"
                                                >
                                                    Verify Expert
                                                </button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-gray-50">
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Expertise & Skills</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {tutor.profile?.skills?.map(skill => (
                                                        <span key={skill} className="px-3 py-1.5 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/10">
                                                            {skill}
                                                        </span>
                                                    )) || <span className="text-xs text-gray-300 italic">No skills listed</span>}
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Professional Bio</p>
                                                <p className="text-sm text-gray-500 font-medium leading-relaxed italic">
                                                    "{tutor.profile?.bio || "No bio provided"}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-32 rounded-[4rem] border border-dashed border-gray-200 flex flex-col items-center text-center">
                        <div className="size-28 bg-gray-50 rounded-[3rem] flex items-center justify-center text-gray-300 mb-10">
                            <span className="material-symbols-outlined text-6xl">verified_user</span>
                        </div>
                        <h4 className="text-3xl font-black text-gray-900 tracking-tight mb-3">Queue is empty</h4>
                        <p className="text-gray-500 max-w-sm font-medium italic">"All expert accounts have been processed. Great job keeping the platform high-quality!"</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default AdminVerifications;
