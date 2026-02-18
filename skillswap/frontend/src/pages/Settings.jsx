import DashboardLayout from "../layouts/DashboardLayout";

const Settings = () => {
    return (
        <DashboardLayout title="Settings" role="Learner">
            <div className="max-w-4xl mx-auto space-y-8">
                <section className="bg-white p-10 rounded-[2.5rem] border border-gray-50 shadow-xl shadow-gray-200/20">
                    <h3 className="text-xl font-black text-gray-900 mb-8 tracking-tight flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">circle_notifications</span>
                        Preferences
                    </h3>
                    <div className="space-y-6">
                        {[
                            { name: 'Email Notifications', status: true },
                            { name: 'Desktop Push Alerts', status: false },
                            { name: 'Marketing Communications', status: false }
                        ].map(item => (
                            <div key={item.name} className="flex justify-between items-center pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                                <span className="font-bold text-gray-700">{item.name}</span>
                                <div className={`w-12 h-6 rounded-full p-1 transition-all ${item.status ? 'bg-primary' : 'bg-gray-200'}`}>
                                    <div className={`size-4 bg-white rounded-full shadow-sm transition-transform ${item.status ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-red-50/50 p-10 rounded-[2.5rem] border border-red-100 shadow-xl shadow-red-200/10">
                    <h3 className="text-xl font-black text-red-600 mb-8 tracking-tight flex items-center gap-3">
                        <span className="material-symbols-outlined">dangerous</span>
                        Danger Zone
                    </h3>
                    <button className="px-8 py-4 bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-200 hover:bg-red-700 transition-all active:scale-95">
                        Deactivate Account
                    </button>
                </section>
            </div>
        </DashboardLayout>
    );
};

export default Settings;
