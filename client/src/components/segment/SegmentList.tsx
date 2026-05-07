import { useMutation } from '@apollo/client';
import { DELETE_SEGMENT } from '../../graphql/mutations';
import { GET_SEGMENTS } from '../../graphql/queries';
import { Segment } from '../../types';

interface SegmentListProps {
  segments: Segment[];
  onEdit: (segment: Segment) => void;
  refetch: () => void;
}

export default function SegmentList({
  segments,
  onEdit,
  refetch,
}: SegmentListProps) {
  const [deleteSegment] = useMutation(DELETE_SEGMENT, {
    refetchQueries: [{ query: GET_SEGMENTS }],
  });

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this segment?')) {
      await deleteSegment({ variables: { id } });
      refetch();
    }
  };

  if (segments.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <p>No segments found</p>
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
            <th>Rules</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {segments.map((segment) => (
            <tr key={segment._id}>
              <td>{segment.name}</td>
              <td>
                {segment.rules.length > 0 ? (
                  <div className="rules-list">
                    {segment.rules.map((rule, index) => (
                      <span key={index} className="rule-tag">
                        {rule.field} {rule.operator} {rule.value}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-muted">No rules</span>
                )}
              </td>
              <td>
                <div className="table-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(segment)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(segment._id)}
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