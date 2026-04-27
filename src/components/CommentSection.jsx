import { useState } from 'react';
import { fmtFull } from '../utils';
import styles from './CommentSection.module.css';

export default function CommentSection({ comments, postId, onAdd, onDelete }) {
  const [text, setText] = useState('');

  function handleSubmit() {
    if (!text.trim()) return;
    onAdd(postId, text.trim());
    setText('');
  }

  return (
    <div className={styles.section}>
      <h3 className={styles.heading}>Comments ({comments.length})</h3>

      {comments.length === 0 && (
        <p className={styles.empty}>No comments yet. Start the discussion!</p>
      )}

      {comments.map((c) => (
        <div key={c.id} className={styles.comment}>
          <button
            className={styles.deleteBtn}
            onClick={() => onDelete(postId, c.id)}
            title="Remove comment"
          >
            ✕ remove
          </button>
          <div className={styles.author}>Fan #{c.id.slice(-4)}</div>
          <div className={styles.text}>{c.text}</div>
          <div className={styles.time}>{fmtFull(c.ts)}</div>
        </div>
      ))}

      <div className={styles.addArea}>
        <div className="form-group">
          <label className="form-label">Leave a comment</label>
          <textarea
            className="form-textarea"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Join the discussion..."
          />
        </div>
        <button className="btn-primary" onClick={handleSubmit} disabled={!text.trim()}>
          Post Comment
        </button>
      </div>
    </div>
  );
}
