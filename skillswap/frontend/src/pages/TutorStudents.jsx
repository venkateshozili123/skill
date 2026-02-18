import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const TutorStudents = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/tutors/my-students', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStudents(res.data.students);
            } catch (err) {
                console.error("Failed to fetch students", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStudents();
    }, []);

    return (
        <DashboardLayout title="My Students" role="Tutor">
            <div className="space-y-8 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Active Learners</h3>
                        <p className="text-gray-500 font-medium">Students you've mentored on the platform.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-50 animate-pulse h-48"></div>
                        ))}
                    </div>
                ) : students.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {students.map(student => (
                            <div key={student._id} className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="size-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black text-2xl border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                                        {student.profile?.profilePicture ? (
                                            <img src={student.profile.profilePicture} alt="" className="w-full h-full object-cover rounded-2xl" />
                                        ) : (
                                            student.name.charAt(0)
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-gray-900 tracking-tight">{student.name}</h4>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Last session: {new Date(student.lastSession).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                    <button className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">chat</span>
                                        History
                                    </button>
                                    <button className="px-5 py-2.5 bg-gray-900 text-white font-black rounded-xl text-[10px] uppercase tracking-widest hover:bg-primary transition-all">
                                        View Profile
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 flex flex-col items-center text-center">
                        <div className="size-20 bg-gray-50 rounded-[2rem] flex items-center justify-center text-gray-300 mb-6">
                            <span className="material-symbols-outlined text-4xl">group_off</span>
                        </div>
                        <h4 className="text-xl font-black text-gray-900 tracking-tight mb-2">No students yet</h4>
                        <p className="text-sm text-gray-500 max-w-xs font-medium italic">"Every expert was once a beginner. Start accepting requests to grow your student base."</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default TutorStudents;
