import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_CUSTOMER, UPDATE_CUSTOMER } from '../../graphql/mutations';
import { GET_CUSTOMERS } from '../../graphql/queries';
import { Customer, Segment, Tag } from '../../types';

interface CustomerFormProps {
  customer: Customer | null;
  segments: Segment[];
  tags: Tag[];
  onClose: () => void;
  onSaved: () => void;
}

export default function CustomerForm({
  customer,
  segments,
  tags,
  onClose,
  onSaved,
}: CustomerFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [createCustomer, { loading: creating }] = useMutation(CREATE_CUSTOMER, {
    refetchQueries: [{ query: GET_CUSTOMERS }],
  });
  const [updateCustomer, { loading: updating }] = useMutation(UPDATE_CUSTOMER, {
    refetchQueries: [{ query: GET_CUSTOMERS }],
  });

  useEffect(() => {
    if (customer) {
      setName(customer.name);
      setEmail(customer.email);
      setPhone(customer.phone);
      setCity(customer.address.city);
      setState(customer.address.state);
      setCountry(customer.address.country);
      setSelectedSegments(customer.segments.map((s) => s._id));
      setSelectedTags(customer.tags.map((t) => t._id));
    }
  }, [customer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const input = {
      name,
      email,
      phone,
      address: {
        city,
        state,
        country,
      },
      segmentIds: selectedSegments,
      tagIds: selectedTags,
    };

    if (customer) {
      await updateCustomer({
        variables: { id: customer._id, input },
      });
    } else {
      await createCustomer({ variables: { input } });
    }

    onSaved();
  };

  const toggleSegment = (id: string) => {
    setSelectedSegments((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleTag = (id: string) => {
    setSelectedTags((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {customer ? 'Edit Customer' : 'Add Customer'}
          </h2>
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
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input
                type="text"
                className="form-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">State</label>
              <input
                type="text"
                className="form-input"
                value={state}
                onChange={(e) => setState(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Country</label>
              <input
                type="text"
                className="form-input"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Segments</label>
              <div className="checkbox-group">
                {segments.map((segment) => (
                  <label key={segment._id} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={selectedSegments.includes(segment._id)}
                      onChange={() => toggleSegment(segment._id)}
                    />
                    {segment.name}
                  </label>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Tags</label>
              <div className="checkbox-group">
                {tags.map((tag) => (
                  <label key={tag._id} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={selectedTags.includes(tag._id)}
                      onChange={() => toggleTag(tag._id)}
                    />
                    <span
                      className="tag"
                      style={{ background: tag.color + '20', color: tag.color }}
                    >
                      {tag.name}
                    </span>
                  </label>
                ))}
              </div>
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
              {customer ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}