import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAllPosts, getPostsByCategory, getCategories, createPost } from '../api/api';
import PostCard from '../components/PostCard';
import CategorySidebar from '../components/CategorySidebar';

export default function Dashboard() {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCat, setSelectedCat] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [postForm, setPostForm] = useState({ pTitle: '', pContent: '', pCode: '', catId: '' });
    const [posting, setPosting] = useState(false);
    const [postMessage, setPostMessage] = useState('');

    useEffect(() => {
        loadCategories();
        loadPosts();
    }, []);

    const loadCategories = async () => {
        try {
            const res = await getCategories();
            setCategories(res.data);
        } catch (err) {
            console.error('Failed to load categories:', err);
        }
    };

    const loadPosts = async (catId = null) => {
        setLoading(true);
        try {
            const res = catId ? await getPostsByCategory(catId) : await getAllPosts();
            setPosts(res.data);
        } catch (err) {
            console.error('Failed to load posts:', err);
        }
        setLoading(false);
    };

    const handleCategorySelect = (catId) => {
        setSelectedCat(catId);
        loadPosts(catId);
    };

    const handlePostSubmit = async (e) => {
        e.preventDefault();
        setPosting(true);
        setPostMessage('');
        try {
            await createPost({ ...postForm, catId: parseInt(postForm.catId) });
            setPostMessage('Post published successfully!');
            setPostForm({ pTitle: '', pContent: '', pCode: '', catId: '' });
            setShowModal(false);
            loadPosts(selectedCat);
        } catch (err) {
            setPostMessage('Failed to create post');
        }
        setPosting(false);
    };

    return (
        <div className="dashboard">
            <CategorySidebar
                categories={categories}
                selectedCat={selectedCat}
                onSelectCat={handleCategorySelect}
            />

            <main>
                <div className="flex justify-between items-center mb-4" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                            {selectedCat ? categories.find(c => c.cid === selectedCat)?.name || 'Posts' : 'All Posts'}
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            {posts.length} {posts.length === 1 ? 'article' : 'articles'} found
                        </p>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                        ✏️ Write Post
                    </button>
                </div>

                {postMessage && (
                    <div className="alert alert-success">{postMessage}</div>
                )}

                {loading ? (
                    <div className="page-loading"><div className="spinner"></div></div>
                ) : posts.length > 0 ? (
                    <div className="posts-grid">
                        {posts.map((post, i) => (
                            <PostCard key={post.pid} post={post} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">📝</div>
                        <h3>No posts yet</h3>
                        <p>Be the first to write a post in this category!</p>
                    </div>
                )}
            </main>

            {/* Create Post Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Write a New Post</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handlePostSubmit}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Category</label>
                                    <select
                                        className="form-select"
                                        value={postForm.catId}
                                        onChange={(e) => setPostForm({ ...postForm, catId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map(cat => (
                                            <option key={cat.cid} value={cat.cid}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Post Title</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="Enter an engaging title"
                                        value={postForm.pTitle}
                                        onChange={(e) => setPostForm({ ...postForm, pTitle: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Content</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Write your article content..."
                                        value={postForm.pContent}
                                        onChange={(e) => setPostForm({ ...postForm, pContent: e.target.value })}
                                        required
                                        style={{ minHeight: '150px' }}
                                    ></textarea>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Code Snippet (optional)</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Paste your code here..."
                                        value={postForm.pCode}
                                        onChange={(e) => setPostForm({ ...postForm, pCode: e.target.value })}
                                        style={{ fontFamily: 'monospace', minHeight: '100px' }}
                                    ></textarea>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={posting}>
                                    {posting ? 'Publishing...' : 'Publish Post'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
