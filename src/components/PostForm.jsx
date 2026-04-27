import { useState, useEffect } from 'react';
import '../styles/shared.css';
import styles from './PostForm.module.css';

export default function PostForm({ post, onSubmit, onClose }) {
  const isEditing = Boolean(post);

  const [title, setTitle] = useState(post?.title ?? '');
  const [content, setContent] = useState(post?.content ?? '');
  const [img, setImg] = useState(post?.img ?? '');
  const [key, setKey] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [img]);

  function handleSubmit() {
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), content: content.trim(), img: img.trim(), key });
  }

  const showPreview = img.startsWith('http') && !imgError;

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Post' : 'New Post'}</h2>
          <button className="modal-close" onClick={onClose}>✕ Close</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Why are Dayseeker tickets at the Pageant so expensive?"
              maxLength={120}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Content (optional)</label>
            <textarea
              className="form-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              placeholder="Share your thoughts, reviews, controversial opinions..."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Image URL (optional)</label>
            <input
              className="form-input"
              value={img}
              onChange={(e) => setImg(e.target.value)}
              placeholder="https://..."
            />
            {showPreview && (
              <img
                className={styles.imgPreview}
                src={img}
                alt="preview"
                onError={() => setImgError(true)}
              />
            )}
          </div>

          {!isEditing && (
            <div className="form-group">
              <label className="form-label">Secret Key (for editing/deleting)</label>
              <input
                className="form-input"
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Choose a secret key to protect your post"
              />
              <p className="form-note">Remember this key. You'll need it to edit or delete your post.</p>
            </div>
          )}

          <div className="form-actions">
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn-primary" onClick={handleSubmit} disabled={!title.trim()}>
              {isEditing ? 'Save Changes' : 'Publish'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
