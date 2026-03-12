import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div>
                    <div className="footer-brand">TechBlog</div>
                    <p className="footer-desc">
                        A modern platform for tech enthusiasts to share, explore, and discuss programming articles, tutorials, and code snippets.
                    </p>
                </div>
                <div>
                    <div className="footer-title">Platform</div>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/dashboard">Browse Posts</Link></li>
                        <li><Link to="/register">Sign Up</Link></li>
                    </ul>
                </div>
                <div>
                    <div className="footer-title">Resources</div>
                    <ul className="footer-links">
                        <li><a href="https://github.com/tapeshchavle/TechBlog" target="_blank" rel="noreferrer">GitHub</a></li>
                        <li><a href="#">Documentation</a></li>
                        <li><a href="#">API Reference</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} TechBlog. Built with ❤️ by Tapesh Chavle.
            </div>
        </footer>
    );
}
