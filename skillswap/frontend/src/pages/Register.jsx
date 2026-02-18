import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'learner',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', formData);
            if (response.status === 201) {
                navigate('/login');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background-light flex items-center justify-center p-4 font-display">
            <div className="max-w-xl w-full grid grid-cols-1 md:grid-cols-5 bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100">
                {/* Visual Side */}
                <div className="hidden md:flex md:col-span-2 bg-primary p-10 flex-col justify-between text-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <svg width="100%" height="100%"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" /></pattern></defs><rect width="100%" height="100%" fill="url(#grid)" /></svg>
                    </div>
                    <div className="relative z-10">
                        <div className="size-10 bg-white/20 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md">
                            <span className="material-symbols-outlined text-white font-bold">school</span>
                        </div>
                        <h2 className="text-3xl font-black leading-tight tracking-tighter">Start your journey today.</h2>
                    </div>
                    <div className="relative z-10">
                        <p className="text-sm font-medium text-white/70 italic">"The best way to predict the future is to create it."</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="md:col-span-3 p-8 sm:p-12">
                    <div className="mb-8">
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-1">Create Account</h3>
                        <p className="text-sm text-gray-500 font-medium tracking-tight">Join thousands of learners worldwide.</p>
                    </div>

                    {error && <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-6 border border-red-100">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all font-medium text-gray-900"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all font-medium text-gray-900"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all font-medium text-gray-900"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">I am a</label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all font-bold text-gray-900 appearance-none"
                                >
                                    <option value="learner">Learner</option>
                                    <option value="tutor">Tutor</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 mt-4"
                        >
                            {loading ? 'Creating Account...' : 'Sign Up Free'}
                        </button>

                        <p className="text-center text-sm text-gray-500 font-medium mt-6">
                            Already have an account? <Link to="/login" className="text-primary font-black hover:underline">Log in</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
