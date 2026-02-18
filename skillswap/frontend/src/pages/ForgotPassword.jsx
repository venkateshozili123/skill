import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const response = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
            setMessage('A reset link has been generated! Check the server console for the link.');
        } catch (err) {
            console.error(err);
            const errorMsg = err.response?.data?.message || 'Server connection failed. Is the backend running?';
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background-light flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="flex justify-center mb-6">
                    <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <span className="material-symbols-outlined text-3xl">lock_reset</span>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">Forgot Password?</h2>
                <p className="text-gray-500 text-center mb-8 text-sm">Enter your email and we'll send you a link to reset your password.</p>

                {message && <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm mb-6 border border-green-100">{message}</div>}
                {error && <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-6 border border-red-100">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-blue-600 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
                    >
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                    <div className="text-center mt-6">
                        <Link to="/login" className="text-sm font-semibold text-primary hover:underline flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                            Back to Login
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
