import { Link } from 'react-router-dom';
import LikeButton from './LikeButton';

export default function PostCard({ post, index = 0 }) {
    const getInitial = (name) => name ? name.charAt(0).toUpperCase() : '?';

    return (
        <article className={`post-card animate-fade-in-up stagger-${(index % 6) + 1}`}>
            <div className="post-card-body">
                <span className="post-card-category">{post.categoryName || 'General'}</span>
                <h3 className="post-card-title">
                    <Link to={`/post/${post.pid}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {post.pTitle}
                    </Link>
                </h3>
                <p className="post-card-excerpt">{post.pContent}</p>
                <div className="post-card-footer">
                    <Link to={`/profile/${post.userId}`} className="post-card-author" style={{ textDecoration: 'none' }}>
                        <div className="post-card-author-avatar">{getInitial(post.userName)}</div>
                        <span>{post.userName}</span>
                    </Link>
                    <div className="post-card-actions">
                        <LikeButton postId={post.pid} initialCount={post.likeCount} />
                    </div>
                </div>
            </div>
        </article>
    );
}
