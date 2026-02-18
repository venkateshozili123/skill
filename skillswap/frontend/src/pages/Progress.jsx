import DashboardLayout from "../layouts/DashboardLayout";

const Progress = () => {
    return (
        <DashboardLayout title="My Progress" role="Learner">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-50 shadow-xl shadow-gray-200/20">
                    <h3 className="text-xl font-black text-gray-900 mb-8 tracking-tight">Learning Streak</h3>
                    <div className="flex items-center gap-6">
                        <div className="size-24 rounded-full border-[8px] border-primary/10 border-t-primary flex items-center justify-center -rotate-45">
                            <span className="rotate-45 font-black text-3xl">0</span>
                        </div>
                        <div>
                            <p className="text-gray-900 font-black text-xl tracking-tight">Days Active</p>
                            <p className="text-gray-500 font-medium">Keep learning to grow your streak!</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-50 shadow-xl shadow-gray-200/20">
                    <h3 className="text-xl font-black text-gray-900 mb-8 tracking-tight">Completed Milestones</h3>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 opacity-30 grayscale">
                            <div className="size-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined">emoji_events</span>
                            </div>
                            <p className="font-bold text-gray-500">Master of Basics</p>
                        </div>
                        <div className="flex items-center gap-4 opacity-30 grayscale">
                            <div className="size-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined">auto_awesome</span>
                            </div>
                            <p className="font-bold text-gray-500">First 10 Hours</p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Progress;
