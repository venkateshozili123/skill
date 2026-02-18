import DashboardLayout from "../layouts/DashboardLayout";

const Messages = () => {
    return (
        <DashboardLayout title="Messages" role="Learner">
            <div className="flex h-[calc(100vh-12rem)] bg-white rounded-[2.5rem] border border-gray-50 overflow-hidden">
                <div className="w-80 border-r border-gray-50 bg-gray-50/30 p-8">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-8">Chat History</h3>
                    <div className="space-y-4">
                        <p className="text-sm font-bold text-gray-400 italic">No conversations yet.</p>
                    </div>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                    <div className="size-20 bg-blue-50 rounded-full flex items-center justify-center text-primary mb-6">
                        <span className="material-symbols-outlined text-4xl">forum</span>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">Select a mentor to chat</h3>
                    <p className="text-gray-500 font-medium mt-2">Messages you receive from tutors will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Messages;
