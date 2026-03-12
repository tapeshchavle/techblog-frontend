import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register as registerApi } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', gender: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.gender) {
            setError('Please select your gender');
            return;
        }
        setLoading(true);
        try {
            const res = await registerApi(form);
            const data = res.data;
            if (data.token) {
                loginUser({
                    userId: data.userId,
                    name: data.name,
                    email: data.email,
                    gender: data.gender,
                    profile: data.profile,
                }, data.token);
                navigate('/dashboard');
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Try again.');
        }
        setLoading(false);
    };

    return (
        <div className="auth-page">
            <div className="auth-card animate-scale-in">
                <div className="glass-card">
                    <div className="auth-icon">🚀</div>
                    <h1 className="auth-title">Join TechBlog</h1>
                    <p className="auth-subtitle">Create your account and start writing</p>

                    {error && <div className="alert alert-error">{error}</div>}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="form-input"
                                placeholder="Create a strong password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Gender</label>
                            <div className="gender-options">
                                <label className={`gender-option ${form.gender === 'male' ? 'selected' : ''}`}>
                                    <input type="radio" name="gender" value="male" onChange={handleChange} />
                                    👨 Male
                                </label>
                                <label className={`gender-option ${form.gender === 'female' ? 'selected' : ''}`}>
                                    <input type="radio" name="gender" value="female" onChange={handleChange} />
                                    👩 Female
                                </label>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
