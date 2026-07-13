import { useState } from 'react';

function LeaveForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="leaveType">Leave Type</label>
        <select
          id="leaveType"
          name="leaveType"
          value={formData.leaveType}
          onChange={handleChange}
          required
        >
          <option value="">— Select Leave Type —</option>
          <option value="Casual Leave">🏖️ Casual Leave</option>
          <option value="Sick Leave">🤒 Sick Leave</option>
          <option value="Emergency Leave">🚨 Emergency Leave</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startDate">Start Date</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">End Date</label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="reason">Reason</label>
        <textarea
          id="reason"
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          placeholder="Briefly describe your reason for leave..."
          required
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg btn-block"
        disabled={loading}
        style={{ marginTop: '8px' }}
      >
        {loading ? '⏳ Submitting...' : '📤 Submit Application'}
      </button>
    </form>
  );
}

export default LeaveForm;
