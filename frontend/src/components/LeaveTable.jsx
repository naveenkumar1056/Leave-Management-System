import StatusBadge from './StatusBadge.jsx';

function LeaveTable({ leaves, showEmployee, actions }) {
  if (!leaves || leaves.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📭</div>
        <p>No leave applications found.</p>
        <p className="subtitle">Your submissions will appear here once created.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {showEmployee && <th>Employee</th>}
            <th>Leave Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Status</th>
            {actions && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              {showEmployee && <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{leave.employeeName}</td>}
              <td>{leave.leaveType}</td>
              <td>{leave.startDate}</td>
              <td>{leave.endDate}</td>
              <td style={{ maxWidth: '200px' }}>{leave.reason}</td>
              <td>
                <StatusBadge status={leave.status} />
              </td>
              {actions && (
                <td>
                  <div className="action-buttons">
                    {actions(leave)}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveTable;
