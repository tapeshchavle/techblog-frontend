export default function CategorySidebar({ categories, selectedCat, onSelectCat }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-title">Categories</div>
            <ul className="sidebar-list">
                <li>
                    <button
                        className={`sidebar-item ${selectedCat === null ? 'active' : ''}`}
                        onClick={() => onSelectCat(null)}
                    >
                        📚 All Posts
                    </button>
                </li>
                {categories.map((cat) => (
                    <li key={cat.cid}>
                        <button
                            className={`sidebar-item ${selectedCat === cat.cid ? 'active' : ''}`}
                            onClick={() => onSelectCat(cat.cid)}
                        >
                            📂 {cat.name}
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}
