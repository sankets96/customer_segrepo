import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_TAG, UPDATE_TAG } from '../../graphql/mutations';
import { GET_TAGS } from '../../graphql/queries';
import { Tag } from '../../types';

interface TagFormProps {
  tag: Tag | null;
  onClose: () => void;
  onSaved: () => void;
}

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
  '#6366f1', '#8b5cf6', '#a855f7', '#ec4899',
];

export default function TagForm({ tag, onClose, onSaved }: TagFormProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  const [createTag, { loading: creating }] = useMutation(CREATE_TAG, {
    refetchQueries: [{ query: GET_TAGS }],
  });
  const [updateTag, { loading: updating }] = useMutation(UPDATE_TAG, {
    refetchQueries: [{ query: GET_TAGS }],
  });

  useEffect(() => {
    if (tag) {
      setName(tag.name);
      setColor(tag.color);
    }
  }, [tag]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const input = { name, color };

    if (tag) {
      await updateTag({
        variables: { id: tag._id, input },
      });
    } else {
      await createTag({ variables: { input } });
    }

    onSaved();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{tag ? 'Edit Tag' : 'Add Tag'}</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Color</label>
              <div className="color-picker">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`color-option ${color === c ? 'selected' : ''}`}
                    style={{ background: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Preview</label>
              <span
                className="tag"
                style={{ background: color + '20', color }}
              >
                {name || 'Tag Name'}
              </span>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={creating || updating}
            >
              {tag ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}