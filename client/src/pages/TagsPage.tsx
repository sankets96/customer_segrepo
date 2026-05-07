import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_TAGS } from '../graphql/queries';
import TagList from '../components/tag/TagList';
import TagForm from '../components/tag/TagForm';
import { Tag } from '../types';

export default function TagsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);

  const { data, refetch } = useQuery(GET_TAGS);
  const tags: Tag[] = data?.tags || [];

  const handleEdit = (tag: Tag) => {
    setEditingTag(tag);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTag(null);
  };

  const handleSaved = () => {
    refetch();
    handleCloseForm();
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Tags</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Add Tag
        </button>
      </div>

      <TagList tags={tags} onEdit={handleEdit} refetch={refetch} />

      {showForm && (
        <TagForm
          tag={editingTag}
          onClose={handleCloseForm}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}