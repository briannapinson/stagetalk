import { useState, useMemo } from 'react';
import PostCard from './PostCard';
import styles from './HomeFeed.module.css';

export default function HomeFeed({ posts, onSelectPost, onNewPost }) {
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState('time'); // 'time' | 'votes'

  const filtered = useMemo(() => {
    let result = posts.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
    if (sortMode === 'votes') {
      result = [...result].sort((a, b) => b.votes - a.votes);
    } else {
      result = [...result].sort((a, b) => b.ts - a.ts);
    }
    return result;
  }, [posts, search, sortMode]);

  return (
    <div className={styles.feed}>
      <div className={styles.toolbar}>
        <span className={styles.toolbarLabel}>Filter:</span>
        <input
          className={styles.searchInput}
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className={styles.toolbarLabel}>Sort:</span>
        <button
          className={`${styles.sortBtn} ${sortMode === 'time' ? styles.active : ''}`}
          onClick={() => setSortMode('time')}
        >
          Latest
        </button>
        <button
          className={`${styles.sortBtn} ${sortMode === 'votes' ? styles.active : ''}`}
          onClick={() => setSortMode('votes')}
        >
          Top
        </button>
        <button className={styles.newPostBtn} onClick={onNewPost}>
          + Post
        </button>
      </div>

      <div className={styles.sectionHead}>
        <h2>On Stage</h2>
        <span className={styles.postCount}>
          {filtered.length} post{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          {search ? 'No posts match your search.' : 'No posts yet.'}
        </div>
      ) : (
        filtered.map((post) => (
          <PostCard key={post.id} post={post} onClick={() => onSelectPost(post.id)} />
        ))
      )}
    </div>
  );
}
