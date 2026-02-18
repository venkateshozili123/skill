import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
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
            const response = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('role', response.data.role);
            localStorage.setItem('name', response.data.name);

            if (response.data.role === 'learner') {
                navigate('/learner-dashboard');
            } else if (response.data.role === 'tutor') {
                navigate('/tutor-dashboard');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background-light flex items-center justify-center p-4 font-display">
            <div className="max-w-xl w-full grid grid-cols-1 md:grid-cols-5 bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100 italic">
                {/* Visual Side */}
                <div className="hidden md:flex md:col-span-2 bg-gray-900 p-10 flex-col justify-between text-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <svg width="100%" height="100%"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="white" /></pattern></defs><rect width="100%" height="100%" fill="url(#dots)" /></svg>
                    </div>
                    <div className="relative z-10">
                        <div className="size-10 bg-primary/20 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10">
                            <span className="material-symbols-outlined text-primary font-bold">login</span>
                        </div>
                        <h2 className="text-3xl font-black leading-tight tracking-tighter">Welcome back, explorer.</h2>
                    </div>
                    <div className="relative z-10">
                        <p className="text-sm font-medium text-white/50 tracking-wide">Continue your learning adventure where you left off.</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="md:col-span-3 p-8 sm:p-12 not-italic">
                    <div className="mb-10">
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-1">Log In</h3>
                        <p className="text-sm text-gray-500 font-medium tracking-tight">Access your personal dashboard.</p>
                    </div>

                    {error && <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-6 border border-red-100">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">mail</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all font-medium text-gray-900"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Password</label>
                                <Link to="/forgot-password" size="sm" className="text-xs font-black text-primary hover:underline">
                                    Forgot?
                                </Link>
                            </div>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">lock</span>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all font-medium text-gray-900"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 mt-4"
                        >
                            {loading ? 'Authenticating...' : 'Sign In'}
                        </button>

                        <p className="text-center text-sm text-gray-500 font-medium mt-8">
                            New here? <Link to="/register" className="text-primary font-black hover:underline">Create an account</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
