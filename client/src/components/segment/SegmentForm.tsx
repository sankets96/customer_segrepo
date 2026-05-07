import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_SEGMENT, UPDATE_SEGMENT } from '../../graphql/mutations';
import { GET_SEGMENTS } from '../../graphql/queries';
import { Segment, SegmentRule } from '../../types';

interface SegmentFormProps {
  segment: Segment | null;
  onClose: () => void;
  onSaved: () => void;
}

export default function SegmentForm({
  segment,
  onClose,
  onSaved,
}: SegmentFormProps) {
  const [name, setName] = useState('');
  const [rules, setRules] = useState<SegmentRule[]>([]);

  const [createSegment, { loading: creating }] = useMutation(CREATE_SEGMENT, {
    refetchQueries: [{ query: GET_SEGMENTS }],
  });
  const [updateSegment, { loading: updating }] = useMutation(UPDATE_SEGMENT, {
    refetchQueries: [{ query: GET_SEGMENTS }],
  });

  useEffect(() => {
    if (segment) {
      setName(segment.name);
      setRules(segment.rules);
    }
  }, [segment]);

  const addRule = () => {
    setRules([...rules, { field: '', operator: '', value: '' }]);
  };

  const removeRule = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  const updateRule = (index: number, field: keyof SegmentRule, value: string) => {
    const updated = [...rules];
    updated[index] = { ...updated[index], [field]: value };
    setRules(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const input = { name, rules };

    if (segment) {
      await updateSegment({
        variables: { id: segment._id, input },
      });
    } else {
      await createSegment({ variables: { input } });
    }

    onSaved();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {segment ? 'Edit Segment' : 'Add Segment'}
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
              <label className="form-label">Rules</label>
              {rules.map((rule, index) => (
                <div key={index} className="rule-row">
                  <select
                    className="form-input"
                    value={rule.field}
                    onChange={(e) => updateRule(index, 'field', e.target.value)}
                    required
                  >
                    <option value="">Select Field</option>
                    <option value="purchaseAmount">Purchase Amount</option>
                    <option value="purchaseCount">Purchase Count</option>
                    <option value="lastPurchaseDate">Last Purchase Date</option>
                    <option value="city">City</option>
                    <option value="state">State</option>
                    <option value="country">Country</option>
                  </select>
                  <select
                    className="form-input"
                    value={rule.operator}
                    onChange={(e) => updateRule(index, 'operator', e.target.value)}
                    required
                  >
                    <option value="">Select Operator</option>
                    <option value="equals">Equals</option>
                    <option value="notEquals">Not Equals</option>
                    <option value="greaterThan">Greater Than</option>
                    <option value="lessThan">Less Than</option>
                    <option value="contains">Contains</option>
                  </select>
                  <input
                    type="text"
                    className="form-input"
                    value={rule.value}
                    onChange={(e) => updateRule(index, 'value', e.target.value)}
                    placeholder="Value"
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeRule(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={addRule}
              >
                + Add Rule
              </button>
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
              {segment ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}