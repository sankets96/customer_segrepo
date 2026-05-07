import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_CUSTOMERS, GET_SEGMENTS, GET_TAGS } from '../graphql/queries';
import CustomerList from '../components/customer/CustomerList';
import CustomerForm from '../components/customer/CustomerForm';
import { Customer, Segment, Tag } from '../types';

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const { data: customersData, refetch } = useQuery(GET_CUSTOMERS, {
    variables: {
      search: search || undefined,
      segmentId: segmentFilter || undefined,
      tagId: tagFilter || undefined,
    },
  });

  const { data: segmentsData } = useQuery(GET_SEGMENTS);
  const { data: tagsData } = useQuery(GET_TAGS);

  const customers: Customer[] = customersData?.customers || [];
  const segments: Segment[] = segmentsData?.segments || [];
  const tags: Tag[] = tagsData?.tags || [];

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCustomer(null);
  };

  const handleSaved = () => {
    refetch();
    handleCloseForm();
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Customers</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Add Customer
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          className="form-input search-input"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-select filter-select"
          value={segmentFilter}
          onChange={(e) => setSegmentFilter(e.target.value)}
        >
          <option value="">All Segments</option>
          {segments.map((segment) => (
            <option key={segment._id} value={segment._id}>
              {segment.name}
            </option>
          ))}
        </select>
        <select
          className="form-select filter-select"
          value={tagFilter}
          onChange={(e) => setTagFilter(e.target.value)}
        >
          <option value="">All Tags</option>
          {tags.map((tag) => (
            <option key={tag._id} value={tag._id}>
              {tag.name}
            </option>
          ))}
        </select>
      </div>

      <CustomerList
        customers={customers}
        onEdit={handleEdit}
        refetch={refetch}
      />

      {showForm && (
        <CustomerForm
          customer={editingCustomer}
          segments={segments}
          tags={tags}
          onClose={handleCloseForm}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}