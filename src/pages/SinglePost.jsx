import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById } from '../api/api';
import LikeButton from '../components/LikeButton';

export default function SinglePost() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPost();
    }, [id]);

    const loadPost = async () => {
        setLoading(true);
        try {
            const res = await getPostById(id);
            setPost(res.data);
        } catch (err) {
            console.error('Failed to load post:', err);
        }
        setLoading(false);
    };

    const getInitial = (name) => name ? name.charAt(0).toUpperCase() : '?';

    if (loading) {
        return <div className="page-loading" style={{ minHeight: '80vh' }}><div className="spinner"></div></div>;
    }

    if (!post) {
        return (
            <div className="single-post">
                <div className="empty-state">
                    <div className="empty-state-icon">🔍</div>
                    <h3>Post not found</h3>
                    <p>The post you're looking for doesn't exist.</p>
                    <Link to="/dashboard" className="btn btn-primary mt-3">Back to Dashboard</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="single-post animate-fade-in">
            <div className="single-post-header">
                <span className="post-card-category" style={{ marginBottom: '1.5rem' }}>
                    {post.categoryName || 'General'}
                </span>
                <h1 className="single-post-title">{post.pTitle}</h1>
                <div className="single-post-meta">
                    <Link to={`/profile/${post.userId}`} className="post-card-author" style={{ textDecoration: 'none' }}>
                        <div className="post-card-author-avatar">{getInitial(post.userName)}</div>
                        <span>{post.userName}</span>
                    </Link>
                    <LikeButton postId={post.pid} initialCount={post.likeCount} />
                </div>
            </div>

            <div className="single-post-content">
                {post.pContent && post.pContent.split('\n').map((paragraph, i) => (
                    paragraph.trim() ? <p key={i}>{paragraph}</p> : null
                ))}
            </div>

            {post.pCode && (
                <div style={{ marginTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                        💻 Code Snippet
                    </h3>
                    <pre className="post-code-block">{post.pCode}</pre>
                </div>
            )}

            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                <Link to="/dashboard" className="btn btn-secondary">← Back to Dashboard</Link>
            </div>
        </div>
    );
}
