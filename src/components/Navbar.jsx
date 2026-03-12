import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logoutUser } = useAuth();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    const getInitial = (name) => name ? name.charAt(0).toUpperCase() : '?';

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <Link to="/" className="navbar-brand">TechBlog</Link>

            <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? '✕' : '☰'}
            </button>

            <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
                {user && (
                    <li><Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link></li>
                )}
                <li className="navbar-actions">
                    {user ? (
                        <>
                            <Link to={`/profile/${user.userId}`} className="navbar-user">
                                <div className="navbar-avatar">{getInitial(user.name)}</div>
                                <span className="navbar-user-name">{user.name}</span>
                            </Link>
                            <button className="btn btn-ghost btn-sm" onClick={logoutUser}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
                            <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
                        </>
                    )}
                </li>
            </ul>
        </nav>
    );
}
