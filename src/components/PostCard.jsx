import { timeAgo } from '../utils';
import styles from './PostCard.module.css';

export default function PostCard({ post, onClick }) {
  return (
    <article className={styles.card} onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      <div className={styles.voteCol}>
        <span className={styles.voteCount}>{post.votes}</span>
        <span className={styles.voteLabel}>votes</span>
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{post.title}</h2>
        <p className={styles.meta}>
          {timeAgo(post.ts)}&nbsp;&nbsp;◆&nbsp;&nbsp;
          {post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}
        </p>
      </div>
      <div className={styles.arrow} aria-hidden="true">›</div>
    </article>
  );
}
