import { useState } from 'react';
import { fmtFull } from '../utils';
import CommentSection from './CommentSection';
import SecretKeyModal from './SecretKeyModal';
import PostForm from './PostForm';
import '../styles/shared.css';
import styles from './PostDetail.module.css';

export default function PostDetail({ post, onClose, onUpvote, onEdit, onDelete, onAddComment, onDeleteComment }) {
  const [keyModal, setKeyModal] = useState(null); // 'edit' | 'delete' | null
  const [showEditForm, setShowEditForm] = useState(false);

  function handleKeyConfirm(entered) {
    if (entered !== post.key) return false;
    if (keyModal === 'edit') { setKeyModal(null); setShowEditForm(true); }
    if (keyModal === 'delete') { setKeyModal(null); onDelete(post.id); }
    return true;
  }

  function initiateEdit() {
    if (post.key) setKeyModal('edit');
    else setShowEditForm(true);
  }

  function initiateDelete() {
    if (post.key) setKeyModal('delete');
    else onDelete(post.id);
  }

  function handleEditSubmit(fields) {
    onEdit(post.id, fields);
    setShowEditForm(false);
  }

  return (
    <>
      <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="modal" style={{ maxWidth: '720px' }}>
          {post.img && (
            <img
              className={styles.heroImg}
              src={post.img}
              alt="post"
              onError={(e) => (e.target.style.display = 'none')}
            />
          )}
          <div className={styles.body}>
            <button className={styles.backBtn} onClick={onClose}>
              ← Back to feed
            </button>

            <p className={styles.meta}>
              {fmtFull(post.ts)}&nbsp;&nbsp;◆&nbsp;&nbsp;
              {post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}
            </p>

            <h1 className={styles.title}>{post.title}</h1>

            {post.content && (
              <p className={styles.content}>{post.content}</p>
            )}

            {/* Upvote bar */}
            <div className={styles.upvoteBar}>
              <button className={styles.upvoteBtn} onClick={() => onUpvote(post.id)}>
                ▲ Upvote
              </button>
              <div>
                <div className={styles.voteNum}>{post.votes}</div>
                <div className={styles.voteWord}>votes</div>
              </div>
            </div>

            {/* Post actions */}
            <div className={styles.actions}>
              <button className="btn-secondary" onClick={initiateEdit}>✎ Edit Post</button>
              <button className="btn-danger" onClick={initiateDelete}>✕ Delete Post</button>
            </div>

            {/* Comments */}
            <CommentSection
              comments={post.comments}
              postId={post.id}
              onAdd={onAddComment}
              onDelete={onDeleteComment}
            />
          </div>
        </div>
      </div>

      {keyModal && (
        <SecretKeyModal
          title={keyModal === 'edit' ? 'Enter Key to Edit' : 'Enter Key to Delete'}
          onConfirm={handleKeyConfirm}
          onClose={() => setKeyModal(null)}
        />
      )}

      {showEditForm && (
        <PostForm
          post={post}
          onSubmit={handleEditSubmit}
          onClose={() => setShowEditForm(false)}
        />
      )}
    </>
  );
}
