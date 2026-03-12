import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
    const { user } = useAuth();

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <div className="hero-badge animate-fade-in">✨ Open Source Blog Platform</div>
                        <h1 className="animate-fade-in-up stagger-1">
                            Share Your <span className="gradient-text">Tech Ideas</span> With The World
                        </h1>
                        <p className="animate-fade-in-up stagger-2">
                            TechBlog is a modern platform for developers and tech enthusiasts to write, share, and discover articles about programming, software engineering, and technology.
                        </p>
                        <div className="hero-actions animate-fade-in-up stagger-3">
                            {user ? (
                                <Link to="/dashboard" className="btn btn-primary btn-lg">Go to Dashboard →</Link>
                            ) : (
                                <>
                                    <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
                                    <Link to="/login" className="btn btn-secondary btn-lg">Sign In</Link>
                                </>
                            )}
                        </div>
                        <div className="hero-stats animate-fade-in-up stagger-4">
                            <div>
                                <div className="hero-stat-value">100+</div>
                                <div className="hero-stat-label">Articles</div>
                            </div>
                            <div>
                                <div className="hero-stat-value">50+</div>
                                <div className="hero-stat-label">Authors</div>
                            </div>
                            <div>
                                <div className="hero-stat-value">10+</div>
                                <div className="hero-stat-label">Categories</div>
                            </div>
                        </div>
                    </div>
                    <div className="hero-visual animate-scale-in stagger-3">
                        <div className="hero-glow"></div>
                        <div className="hero-card-stack">
                            <div className="card" style={{ transform: 'rotate(-3deg)', marginBottom: '-2rem', position: 'relative', zIndex: 1, opacity: 0.6 }}>
                                <div style={{ height: 12, width: '60%', background: 'var(--bg-glass-strong)', borderRadius: 6, marginBottom: 8 }}></div>
                                <div style={{ height: 8, width: '90%', background: 'var(--bg-glass)', borderRadius: 4, marginBottom: 6 }}></div>
                                <div style={{ height: 8, width: '75%', background: 'var(--bg-glass)', borderRadius: 4 }}></div>
                            </div>
                            <div className="card" style={{ transform: 'rotate(1deg)', position: 'relative', zIndex: 2 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--gradient-primary)' }}></div>
                                    <div>
                                        <div style={{ height: 10, width: 80, background: 'var(--bg-glass-strong)', borderRadius: 5, marginBottom: 4 }}></div>
                                        <div style={{ height: 6, width: 50, background: 'var(--bg-glass)', borderRadius: 3 }}></div>
                                    </div>
                                </div>
                                <div style={{ height: 14, width: '80%', background: 'var(--bg-glass-strong)', borderRadius: 7, marginBottom: 10 }}></div>
                                <div style={{ height: 8, width: '100%', background: 'var(--bg-glass)', borderRadius: 4, marginBottom: 6 }}></div>
                                <div style={{ height: 8, width: '95%', background: 'var(--bg-glass)', borderRadius: 4, marginBottom: 6 }}></div>
                                <div style={{ height: 8, width: '70%', background: 'var(--bg-glass)', borderRadius: 4, marginBottom: 16 }}></div>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <div style={{ height: 28, width: 60, background: 'rgba(99,102,241,0.2)', borderRadius: 6, border: '1px solid rgba(99,102,241,0.3)' }}></div>
                                    <div style={{ height: 28, width: 50, background: 'var(--bg-glass)', borderRadius: 6 }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section">
                <div className="section-header">
                    <div className="section-label animate-fade-in">Features</div>
                    <h2 className="section-title animate-fade-in-up">Everything You Need to Blog</h2>
                    <p className="section-desc animate-fade-in-up stagger-1">
                        Write about tech, share code snippets, get likes, and build your audience — all in one place.
                    </p>
                </div>
                <div className="features-grid">
                    <div className="feature-card animate-fade-in-up stagger-1">
                        <div className="feature-icon">✍️</div>
                        <h3>Write & Publish</h3>
                        <p>Create rich blog posts with code snippets. Share your knowledge about programming, frameworks, and tools.</p>
                    </div>
                    <div className="feature-card animate-fade-in-up stagger-2">
                        <div className="feature-icon">📂</div>
                        <h3>Categories</h3>
                        <p>Organize posts by categories like Programming Languages, Projects, Data Structures, and more.</p>
                    </div>
                    <div className="feature-card animate-fade-in-up stagger-3">
                        <div className="feature-icon">❤️</div>
                        <h3>Like & Engage</h3>
                        <p>Show appreciation for great articles with likes. See the most popular posts in the community.</p>
                    </div>
                    <div className="feature-card animate-fade-in-up stagger-4">
                        <div className="feature-icon">👤</div>
                        <h3>User Profiles</h3>
                        <p>Build your developer profile. See all your published posts and manage your account in one place.</p>
                    </div>
                    <div className="feature-card animate-fade-in-up stagger-5">
                        <div className="feature-icon">🔒</div>
                        <h3>Secure Auth</h3>
                        <p>JWT-based authentication keeps your account safe. Register, login, and manage sessions securely.</p>
                    </div>
                    <div className="feature-card animate-fade-in-up stagger-6">
                        <div className="feature-icon">📱</div>
                        <h3>Responsive Design</h3>
                        <p>Beautiful on any device. Mobile-first design ensures a great experience everywhere you go.</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section" style={{ textAlign: 'center' }}>
                <div className="glass-card animate-fade-in-up" style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 className="section-title" style={{ marginBottom: '1rem' }}>Ready to Start Writing?</h2>
                    <p className="section-desc" style={{ margin: '0 auto 2rem' }}>
                        Join the TechBlog community today. It's free, open source, and built for developers like you.
                    </p>
                    <div className="hero-actions" style={{ justifyContent: 'center' }}>
                        <Link to="/register" className="btn btn-primary btn-lg">Create Your Account</Link>
                        <a href="https://github.com/tapeshchavle/TechBlog" target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">
                            ⭐ Star on GitHub
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
