import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_SEGMENTS } from '../graphql/queries';
import SegmentList from '../components/segment/SegmentList';
import SegmentForm from '../components/segment/SegmentForm';
import { Segment } from '../types';

export default function SegmentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingSegment, setEditingSegment] = useState<Segment | null>(null);

  const { data, refetch } = useQuery(GET_SEGMENTS);
  const segments: Segment[] = data?.segments || [];

  const handleEdit = (segment: Segment) => {
    setEditingSegment(segment);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingSegment(null);
  };

  const handleSaved = () => {
    refetch();
    handleCloseForm();
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Segments</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Add Segment
        </button>
      </div>

      <SegmentList segments={segments} onEdit={handleEdit} refetch={refetch} />

      {showForm && (
        <SegmentForm
          segment={editingSegment}
          onClose={handleCloseForm}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}