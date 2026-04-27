import { useState } from 'react';
import '../styles/shared.css';

export default function SecretKeyModal({ title, onConfirm, onClose }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  function handleConfirm() {
    const ok = onConfirm(value);
    if (!ok) {
      setError(true);
      setValue('');
    }
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: '400px' }}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '1rem', letterSpacing: '1px' }}>
            Enter the secret key you set when creating this post.
          </p>
          <input
            className="form-input"
            type="password"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(false); }}
            placeholder="Secret key..."
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
          />
          {error && (
            <p style={{ color: 'var(--red)', fontSize: '11px', marginTop: '8px' }}>
              Incorrect key. Try again.
            </p>
          )}
          <div className="form-actions">
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn-primary" onClick={handleConfirm}>Confirm</button>
          </div>
        </div>
      </div>
    </div>
  );
}
