import DashboardLayout from "../layouts/DashboardLayout";

const Notifications = () => {
    const notifications = [
        {
            id: 1,
            title: "Welcome to SkillSwap!",
            desc: "Start exploring mentors and level up your skills today.",
            time: "2 mins ago",
            icon: "celebration",
            color: "bg-blue-100 text-blue-600",
            unread: true
        },
        {
            id: 2,
            title: "Profile Verified",
            desc: "Your tutor profile has been approved based on your credentials.",
            time: "1 hour ago",
            icon: "verified",
            color: "bg-green-100 text-green-600",
            unread: false
        },
        {
            id: 3,
            title: "Security Alert",
            desc: "A new login was detected from a new browser.",
            time: "Yesterday",
            icon: "security",
            color: "bg-orange-100 text-orange-600",
            unread: false
        }
    ];

    return (
        <DashboardLayout title="Notifications" role="Learner">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Recent Activity</h3>
                    <button className="text-primary text-sm font-black hover:underline">Mark all as read</button>
                </div>

                <div className="space-y-4">
                    {notifications.map((notif) => (
                        <div key={notif.id} className={`p-6 rounded-[2rem] border transition-all duration-300 flex gap-6 items-start group hover:scale-[1.02] cursor-pointer ${notif.unread ? "bg-white border-primary/20 shadow-xl shadow-primary/5" : "bg-white/50 border-gray-100 shadow-sm"}`}>
                            <div className={`size-14 rounded-2xl ${notif.color} flex items-center justify-center shrink-0 shadow-lg`}>
                                <span className="material-symbols-outlined text-2xl">{notif.icon}</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className={`text-lg font-black tracking-tight ${notif.unread ? "text-gray-900" : "text-gray-500"}`}>
                                        {notif.title}
                                    </h4>
                                    <span className="text-xs font-bold text-gray-400">{notif.time}</span>
                                </div>
                                <p className="text-gray-500 font-medium leading-relaxed">{notif.desc}</p>
                            </div>
                            {notif.unread && (
                                <div className="size-2.5 bg-primary rounded-full mt-2"></div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="pt-10 flex flex-col items-center gap-4 text-center opacity-40">
                    <span className="material-symbols-outlined text-6xl">history</span>
                    <p className="text-sm font-bold text-gray-500 italic">No older notifications to show.</p>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Notifications;
