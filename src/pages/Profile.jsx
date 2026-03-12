import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile, getPostsByUser, updateUserProfile } from '../api/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function Profile() {
    const { id } = useParams();
    const { user, updateUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [editForm, setEditForm] = useState({ name: '', email: '', password: '' });
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    const isOwner = user && user.userId === parseInt(id);

    useEffect(() => {
        loadProfile();
        loadUserPosts();
    }, [id]);

    const loadProfile = async () => {
        try {
            const res = await getUserProfile(id);
            setProfile(res.data);
            setEditForm({ name: res.data.name, email: res.data.email, password: '' });
        } catch (err) {
            console.error('Failed to load profile:', err);
        }
    };

    const loadUserPosts = async () => {
        setLoading(true);
        try {
            const res = await getPostsByUser(id);
            setPosts(res.data);
        } catch (err) {
            console.error('Failed to load user posts:', err);
        }
        setLoading(false);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');
        try {
            const payload = { name: editForm.name, email: editForm.email };
            if (editForm.password) payload.password = editForm.password;
            const res = await updateUserProfile(id, payload);
            if (res.data.success) {
                setMessage('Profile updated successfully!');
                setProfile({ ...profile, name: editForm.name, email: editForm.email });
                updateUser({ ...user, name: editForm.name, email: editForm.email });
                setEditing(false);
            } else {
                setMessage(res.data.message || 'Update failed');
            }
        } catch (err) {
            setMessage('Failed to update profile');
        }
        setSaving(false);
    };

    const getInitial = (name) => name ? name.charAt(0).toUpperCase() : '?';

    if (!profile && !loading) {
        return (
            <div className="section">
                <div className="empty-state">
                    <div className="empty-state-icon">👤</div>
                    <h3>User not found</h3>
                </div>
            </div>
        );
    }

    return (
        <div className="section" style={{ paddingTop: '6rem' }}>
            {profile && (
                <div className="profile-header animate-fade-in-up">
                    <div className="profile-avatar-lg">{getInitial(profile.name)}</div>
                    <div className="profile-info" style={{ flex: 1 }}>
                        {editing ? (
                            <form onSubmit={handleSave}>
                                <div className="form-group">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={editForm.name}
                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        value={editForm.email}
                                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">New Password (leave blank to keep current)</label>
                                    <input
                                        type="password"
                                        className="form-input"
                                        value={editForm.password}
                                        onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                                        placeholder="Enter new password"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={saving}>
                                        {saving ? 'Saving...' : 'Save Changes'}
                                    </button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <h2>{profile.name}</h2>
                                <p>{profile.email}</p>
                                {profile.gender && (
                                    <p style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                        {profile.gender === 'male' || profile.gender === 'Male' ? '👨' : '👩'} {profile.gender}
                                    </p>
                                )}
                                {isOwner && (
                                    <button className="btn btn-secondary btn-sm mt-2" onClick={() => setEditing(true)}>
                                        ✏️ Edit Profile
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}

            {message && <div className="alert alert-success">{message}</div>}

            <div style={{ marginTop: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                    {isOwner ? 'Your Posts' : `Posts by ${profile?.name || 'User'}`}
                </h2>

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
                        <h3>No posts published yet</h3>
                        <p>{isOwner ? 'Start writing your first article!' : 'This user hasn\'t published any posts yet.'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
