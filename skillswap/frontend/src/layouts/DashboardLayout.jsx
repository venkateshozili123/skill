import { useNavigate, NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const DashboardLayout = ({ title, role, children }) => {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [userData, setUserData] = useState({ name: '', profile: { profilePicture: '' } });

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const res = await axios.get('http://localhost:5000/api/auth/me', {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    setUserData(res.data.user);
                } catch (err) {
                    console.error("Failed to fetch user data for header", err);
                }
            }
        };
        fetchUserData();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const navItems = [
        { name: "Dashboard", icon: "dashboard", path: "/learner-dashboard" },
        { name: "Schedule", icon: "calendar_month", path: "/schedule" },
        { name: "Messages", icon: "chat", path: "/messages" },
        { name: "Progress", icon: "monitoring", path: "/progress" },
        { name: "Settings", icon: "settings", path: "/settings" },
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-display">
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 w-72 bg-white border-r border-gray-100 flex flex-col z-50 transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="p-8 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary size-10 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined">school</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-gray-900 tracking-tight">SkillSwap</h1>
                            <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em]">{role} Portal</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 ${isActive
                                    ? "bg-primary text-white shadow-xl shadow-primary/20 font-bold"
                                    : "text-gray-500 hover:bg-gray-50 font-bold hover:text-gray-900"
                                }`
                            }
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 border-t border-gray-50">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-6 py-4 w-full text-red-500 hover:bg-red-50 rounded-2xl font-bold transition-all"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 lg:ml-72 transition-all duration-300">
                <header className="bg-white/80 backdrop-blur-md border-b border-gray-50 h-20 flex items-center justify-between px-6 lg:px-12 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden size-10 flex items-center justify-center text-gray-400 hover:bg-gray-50 rounded-xl"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                        <h2 className="text-xl font-black text-gray-900 tracking-tight">{title}</h2>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-6">
                        <Link to="/notifications" className="size-12 flex items-center justify-center text-gray-400 hover:bg-gray-50 rounded-2xl relative transition-all group">
                            <span className="material-symbols-outlined text-2xl group-hover:text-primary">notifications</span>
                            <span className="absolute top-3 right-3 size-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </Link>

                        <Link to="/profile" className="flex items-center gap-3 group">
                            <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black shadow-inner group-hover:bg-primary group-hover:text-white transition-all duration-300 overflow-hidden">
                                {userData.profile?.profilePicture ? (
                                    <img src={userData.profile.profilePicture} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    userData.name?.charAt(0) || localStorage.getItem('name')?.charAt(0) || 'U'
                                )}
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Account</p>
                                <p className="text-sm font-black text-gray-900 tracking-tight leading-none truncate max-w-[100px] group-hover:text-primary transition-colors">
                                    {userData.name || localStorage.getItem('name') || 'User'}
                                </p>
                            </div>
                        </Link>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-6 lg:p-12">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
