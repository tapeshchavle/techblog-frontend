import { useState } from 'react';
import { toggleLike } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function LikeButton({ postId, initialCount = 0 }) {
    const { user } = useAuth();
    const [liked, setLiked] = useState(false);
    const [count, setCount] = useState(initialCount);
    const [animating, setAnimating] = useState(false);

    const handleLike = async () => {
        if (!user) return;
        setAnimating(true);
        try {
            const res = await toggleLike(postId);
            setLiked(res.data.liked);
            setCount(res.data.count);
        } catch (err) {
            console.error('Like failed:', err);
        }
        setTimeout(() => setAnimating(false), 300);
    };

    return (
        <button
            className={`post-action-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
            title={user ? 'Like this post' : 'Login to like'}
            style={{ transform: animating ? 'scale(1.2)' : 'scale(1)', transition: 'transform 0.2s ease' }}
        >
            {liked ? '❤️' : '🤍'} {count}
        </button>
    );
}
