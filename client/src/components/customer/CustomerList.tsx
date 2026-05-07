import { useMutation } from '@apollo/client';
import { DELETE_CUSTOMER } from '../../graphql/mutations';
import { GET_CUSTOMERS } from '../../graphql/queries';
import { Customer } from '../../types';

interface CustomerListProps {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  refetch: () => void;
}

export default function CustomerList({
  customers,
  onEdit,
  refetch,
}: CustomerListProps) {
  const [deleteCustomer] = useMutation(DELETE_CUSTOMER, {
    refetchQueries: [{ query: GET_CUSTOMERS }],
  });

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      await deleteCustomer({ variables: { id } });
      refetch();
    }
  };

  if (customers.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <p>No customers found</p>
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
            <th>Email</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Segments</th>
            <th>Tags</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer._id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>
                {customer.address.city}, {customer.address.state}, {customer.address.country}
              </td>
              <td>
                {customer.segments.map((seg) => (
                  <span
                    key={seg._id}
                    className="tag"
                    style={{ background: '#e0e7ff', color: '#3730a3' }}
                  >
                    {seg.name}
                  </span>
                ))}
              </td>
              <td>
                {customer.tags.map((tag) => (
                  <span
                    key={tag._id}
                    className="tag"
                    style={{ background: tag.color + '20', color: tag.color }}
                  >
                    {tag.name}
                  </span>
                ))}
              </td>
              <td>
                <div className="table-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(customer)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(customer._id)}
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