import { useState, useEffect, useRef } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState({
        name: '',
        email: '',
        role: '',
        profile: {
            bio: '',
            skills: [],
            hourlyRate: 0,
            profilePicture: '',
            coverImage: '',
        }
    });

    const [formData, setFormData] = useState({ ...user });
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const profileInputRef = useRef(null);
    const coverInputRef = useRef(null);

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/auth/me', {
                headers: { Authorization: `Bearer ${token}` }
            });

            const userData = res.data.user;
            // Ensure profile object exists
            if (!userData.profile) {
                userData.profile = { bio: '', skills: [], hourlyRate: 0, profilePicture: '', coverImage: '' };
            }

            setUser(userData);
            setFormData(userData);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError("Failed to load profile. Please try logging in again.");
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.put('http://localhost:5000/api/auth/update-profile', {
                name: formData.name,
                bio: formData.profile.bio,
                profilePicture: formData.profile.profilePicture,
                coverImage: formData.profile.coverImage,
                skills: formData.profile.skills,
                hourlyRate: formData.profile.hourlyRate
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setUser(res.data.user);
            setIsEditing(false);
            setMessage("Profile updated successfully!");
            localStorage.setItem('name', res.data.user.name);
            setTimeout(() => setMessage(""), 3000);
        } catch (err) {
            console.error(err);
            setError("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'profile') {
                    setFormData(prev => ({
                        ...prev,
                        profile: { ...prev.profile, profilePicture: reader.result }
                    }));
                } else {
                    setFormData(prev => ({
                        ...prev,
                        profile: { ...prev.profile, coverImage: reader.result }
                    }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    if (loading && !user.name) {
        return (
            <DashboardLayout title="Loading Profile..." role="Learner">
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="animate-spin size-12 border-4 border-primary border-t-transparent rounded-full"></div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout title="My Profile" role={user.role}>
            <div className="max-w-4xl mx-auto pb-20">
                {message && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center gap-3 animate-fade-in">
                        <span className="material-symbols-outlined">check_circle</span>
                        {message}
                    </div>
                )}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl flex items-center gap-3 animate-fade-in">
                        <span className="material-symbols-outlined">error</span>
                        {error}
                    </div>
                )}

                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden relative">
                    {/* Cover Photo Area */}
                    <div
                        className="h-48 md:h-64 bg-gradient-to-r from-primary to-blue-600 relative group"
                        style={user.profile.coverImage || formData.profile.coverImage ? { backgroundImage: `url(${isEditing ? formData.profile.coverImage : user.profile.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
                    >
                        {isEditing && (
                            <button
                                onClick={() => coverInputRef.current.click()}
                                className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                            >
                                <div className="flex flex-col items-center gap-2">
                                    <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                                    <span className="font-bold text-sm">Change Cover</span>
                                </div>
                            </button>
                        )}
                        <input
                            type="file"
                            ref={coverInputRef}
                            hidden
                            accept="image/*"
                            onChange={(e) => handleImageChange(e, 'cover')}
                        />

                        {/* Profile Picture */}
                        <div className="absolute -bottom-16 left-6 md:left-12 p-2 bg-white rounded-[2.5rem] shadow-xl">
                            <div className="relative group shrink-0">
                                <div className="size-32 md:size-40 rounded-[2rem] bg-gray-100 flex items-center justify-center text-primary text-5xl font-black border-4 border-white shadow-inner overflow-hidden">
                                    {(isEditing ? formData.profile.profilePicture : user.profile.profilePicture) ? (
                                        <img
                                            src={isEditing ? formData.profile.profilePicture : user.profile.profilePicture}
                                            alt="Profile"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        (isEditing ? formData.name : user.name)?.charAt(0) || 'U'
                                    )}
                                </div>
                                {isEditing && (
                                    <button
                                        onClick={() => profileInputRef.current.click()}
                                        className="absolute inset-0 bg-black/40 rounded-[2rem] flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity border-4 border-white"
                                    >
                                        <span className="material-symbols-outlined">camera_alt</span>
                                    </button>
                                )}
                                <input
                                    type="file"
                                    ref={profileInputRef}
                                    hidden
                                    accept="image/*"
                                    onChange={(e) => handleImageChange(e, 'profile')}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-20 md:pt-24 px-6 md:px-12 pb-12">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10">
                            <div>
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    <h3 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">{isEditing ? formData.name : user.name}</h3>
                                    {user.role === 'tutor' && (
                                        <div className="flex gap-2">
                                            {user.profile?.verificationStatus === 'verified' ? (
                                                <span className="px-4 py-1.5 bg-green-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5 shadow-lg shadow-green-200">
                                                    <span className="material-symbols-outlined text-[14px]">verified</span>
                                                    Verified Expert
                                                </span>
                                            ) : (
                                                <span className="px-4 py-1.5 bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5 shadow-lg shadow-amber-200">
                                                    <span className="material-symbols-outlined text-[14px]">pending</span>
                                                    Verification Pending
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-1">{user.role}</p>
                            </div>
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="w-full md:w-auto px-8 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                                >
                                    <span className="material-symbols-outlined text-lg">edit</span>
                                    Edit Profile
                                </button>
                            ) : (
                                <div className="flex gap-3 w-full md:w-auto">
                                    <button
                                        onClick={handleUpdate}
                                        disabled={loading}
                                        className="flex-1 md:flex-none px-8 py-4 bg-black text-white font-black rounded-2xl shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50"
                                    >
                                        {loading ? "Saving..." : "Save Changes"}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setIsEditing(false);
                                            setFormData(user);
                                        }}
                                        className="flex-1 md:flex-none px-8 py-4 bg-gray-100 text-gray-500 font-black rounded-2xl hover:bg-gray-200 transition-all"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </div>

                        {isEditing ? (
                            <div className="space-y-8 animate-fade-in">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white outline-none transition-all font-bold"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Daily Rate ($)</label>
                                        <input
                                            type="number"
                                            value={formData.profile.hourlyRate}
                                            onChange={(e) => setFormData({ ...formData, profile: { ...formData.profile, hourlyRate: e.target.value } })}
                                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white outline-none transition-all font-bold"
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Bio</label>
                                        <textarea
                                            rows="4"
                                            value={formData.profile.bio}
                                            onChange={(e) => setFormData({ ...formData, profile: { ...formData.profile, bio: e.target.value } })}
                                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white outline-none transition-all font-bold resize-none"
                                            placeholder="Write something about yourself..."
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-12 animate-fade-in">
                                <section>
                                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">About Me</h4>
                                    <p className="text-gray-600 font-medium leading-relaxed text-lg">
                                        {user.profile.bio ? (
                                            <span className="italic">"{user.profile.bio}"</span>
                                        ) : (
                                            <span className="text-gray-300 italic">No bio added yet. Click edit to introduce yourself!</span>
                                        )}
                                    </p>
                                </section>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <section>
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Learning Interests</h4>
                                            <span className="material-symbols-outlined text-primary/30">auto_awesome</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {user.profile.skills.length > 0 ? user.profile.skills.map(skill => (
                                                <span key={skill} className="px-5 py-2.5 bg-primary/5 text-primary text-xs font-black rounded-xl border border-primary/10">
                                                    {skill}
                                                </span>
                                            )) : (
                                                <p className="text-sm text-gray-400 italic">No interests added yet.</p>
                                            )}
                                        </div>
                                    </section>
                                    <section>
                                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Activity Stats</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-6 bg-gray-50 rounded-3xl group hover:bg-white hover:shadow-xl hover:shadow-gray-200 transition-all duration-500">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 group-hover:text-primary">Budget/Rate</p>
                                                <p className="text-2xl font-black text-gray-900">${user.profile.hourlyRate || 0}/hr</p>
                                            </div>
                                            <div className="p-6 bg-gray-50 rounded-3xl group hover:bg-white hover:shadow-xl hover:shadow-gray-200 transition-all duration-500">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 group-hover:text-primary">Completed</p>
                                                <p className="text-2xl font-black text-gray-900">0</p>
                                            </div>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Profile;
