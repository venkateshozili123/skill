import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";

const FindTutors = () => {
    const [tutors, setTutors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [bookingTutor, setBookingTutor] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchTutors = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/auth/tutors');
                setTutors(res.data.tutors || []);
            } catch (err) {
                console.error("Failed to fetch tutors", err);
            } finally {
                setLoading(false);
            }
        };
        fetchTutors();
    }, []);

    const handleBook = (tutor) => {
        setBookingTutor(tutor);
    };

    const confirmBooking = async () => {
        try {
            const token = localStorage.getItem('token');
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(14, 0, 0, 0);

            await axios.post('http://localhost:5000/api/sessions/book', {
                tutorId: bookingTutor._id,
                tutorName: bookingTutor.name,
                date: tomorrow
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setMessage(`Successfully booked a session with ${bookingTutor.name}!`);
            setBookingTutor(null);
            setTimeout(() => setMessage(""), 5000);
        } catch (err) {
            console.error(err);
            alert("Booking failed. Please try again.");
        }
    };

    return (
        <DashboardLayout title="Find a Tutor" role="Learner">
            <div className="max-w-6xl mx-auto pb-20">
                {message && (
                    <div className="mb-8 p-6 bg-green-50 border border-green-100 text-green-700 rounded-3xl flex items-center gap-4 animate-fade-in shadow-lg shadow-green-200/20">
                        <span className="material-symbols-outlined text-3xl font-bold">celebration</span>
                        <div>
                            <p className="font-black text-lg">Booking Confirmed!</p>
                            <p className="text-sm font-medium">{message}</p>
                        </div>
                    </div>
                )}

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                    <div>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tight">Available Mentors</h3>
                        <p className="text-gray-500 font-medium tracking-tight">Choose the perfect peer mentor for your journey.</p>
                    </div>
                    <div className="relative w-full md:w-96">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Search by skill or name..."
                            className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white rounded-[2.5rem] p-8 border border-gray-50 shadow-sm animate-pulse">
                                <div className="size-20 bg-gray-100 rounded-2xl mb-6"></div>
                                <div className="h-6 bg-gray-100 rounded-full w-2/3 mb-4"></div>
                                <div className="h-4 bg-gray-100 rounded-full w-full mb-2"></div>
                                <div className="h-4 bg-gray-100 rounded-full w-5/6 mb-8"></div>
                                <div className="flex gap-2">
                                    <div className="h-8 bg-gray-100 rounded-xl w-16"></div>
                                    <div className="h-8 bg-gray-100 rounded-xl w-16"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {tutors.map(tutor => (
                            <div key={tutor.id} className="bg-white rounded-[2.5rem] p-8 border border-gray-50 shadow-xl shadow-gray-200/20 hover:-translate-y-2 transition-all duration-500 group flex flex-col">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="size-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-3xl shadow-inner group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                        {tutor.name.charAt(0)}
                                    </div>
                                    <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-xl font-black text-xs">
                                        <span className="material-symbols-outlined text-sm">star</span>
                                        {tutor.rating}
                                    </div>
                                </div>
                                <h4 className="text-xl font-black text-gray-900 tracking-tight mb-2 group-hover:text-primary transition-colors">{tutor.name}</h4>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6 line-clamp-3">{tutor.bio}</p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {tutor.skills.map(skill => (
                                        <span key={skill} className="px-3 py-1.5 bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-gray-100 group-hover:border-primary/20 group-hover:bg-primary/5 group-hover:text-primary transition-all">
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rate</p>
                                        <p className="text-xl font-black text-gray-900">${tutor.rate}<span className="text-xs text-gray-400">/hr</span></p>
                                    </div>
                                    <button
                                        onClick={() => handleBook(tutor)}
                                        className="px-6 py-3 bg-gray-900 text-white font-black rounded-xl hover:bg-primary hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95"
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Booking Modal */}
                {bookingTutor && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-fade-in">
                        <div className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl relative animate-scale-in">
                            <button
                                onClick={() => setBookingTutor(null)}
                                className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition-colors"
                            >
                                <span className="material-symbols-outlined text-3xl">close</span>
                            </button>

                            <h3 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Book Session</h3>
                            <p className="text-gray-500 font-medium mb-8 italic">Choose a date for your 1-on-1 with {bookingTutor.name}.</p>

                            <div className="space-y-6">
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Suggested Date</p>
                                    <div className="flex items-center gap-4 text-gray-900 font-black">
                                        <span className="material-symbols-outlined text-primary">event</span>
                                        Tomorrow, 2:00 PM - 3:00 PM
                                    </div>
                                </div>
                                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                                    <p className="text-xs font-black text-primary/60 uppercase tracking-widest mb-1">Total Due</p>
                                    <p className="text-3xl font-black text-primary">${bookingTutor.rate}.00</p>
                                </div>
                                <button
                                    onClick={confirmBooking}
                                    className="w-full py-5 bg-primary text-white font-black rounded-[2rem] shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 active:translate-y-0 transition-all"
                                >
                                    Confirm & Pay
                                </button>
                                <p className="text-center text-[10px] text-gray-400 font-black uppercase tracking-widest">Secure checkout via Stripe</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default FindTutors;
