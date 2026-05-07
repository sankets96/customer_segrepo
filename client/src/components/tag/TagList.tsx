import { useMutation } from '@apollo/client';
import { DELETE_TAG } from '../../graphql/mutations';
import { GET_TAGS } from '../../graphql/queries';
import { Tag } from '../../types';

interface TagListProps {
  tags: Tag[];
  onEdit: (tag: Tag) => void;
  refetch: () => void;
}

export default function TagList({ tags, onEdit, refetch }: TagListProps) {
  const [deleteTag] = useMutation(DELETE_TAG, {
    refetchQueries: [{ query: GET_TAGS }],
  });

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this tag?')) {
      await deleteTag({ variables: { id } });
      refetch();
    }
  };

  if (tags.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <p>No tags found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Color</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tags.map((tag) => (
            <tr key={tag._id}>
              <td>
                <span
                  className="tag"
                  style={{ background: tag.color + '20', color: tag.color }}
                >
                  {tag.name}
                </span>
              </td>
              <td>
                <span
                  style={{
                    display: 'inline-block',
                    width: '1.5rem',
                    height: '1.5rem',
                    borderRadius: '4px',
                    background: tag.color,
                  }}
                />
              </td>
              <td>
                <div className="table-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(tag)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(tag._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}