import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import LeaveTable from '../components/LeaveTable.jsx';
import Loader from '../components/Loader.jsx';
import { getAllLeaves, approveLeave, rejectLeave } from '../services/leaveService';

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLeaves = async () => {
    try {
      const data = await getAllLeaves();
      setLeaves(data);
      setError('');
    } catch (err) {
      setError('Failed to load leave applications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') {
      navigate('/login');
      return;
    }

    fetchLeaves();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveLeave(id);
      await fetchLeaves();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to approve leave.';
      setError(msg);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectLeave(id);
      await fetchLeaves();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to reject leave.';
      setError(msg);
    }
  };

  if (!user) return null;

  const pending = leaves.filter((l) => l.status === 'PENDING').length;
  const approved = leaves.filter((l) => l.status === 'APPROVED').length;
  const rejected = leaves.filter((l) => l.status === 'REJECTED').length;

  const renderActions = (leave) => {
    if (leave.status !== 'PENDING') return null;
    return (
      <>
        <button
          className="btn btn-success btn-sm"
          onClick={() => handleApprove(leave.id)}
        >
          ✓ Approve
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => handleReject(leave.id)}
        >
          ✕ Reject
        </button>
      </>
    );
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="dashboard-hero">
          <div className="dashboard-hero-content">
            <h2>Admin Dashboard 🛡️</h2>
            <p>Review and manage all employee leave requests from here.</p>
            <span className="user-role">⚙️ Administrator</span>
          </div>
        </div>

        {!loading && (
          <div className="stats-grid">
            <div className="stat-card stat-card--info">
              <div className="stat-icon stat-icon--info">📊</div>
              <div className="stat-value">{leaves.length}</div>
              <div className="stat-label">Total Requests</div>
            </div>
            <div className="stat-card stat-card--warning">
              <div className="stat-icon stat-icon--warning">⏳</div>
              <div className="stat-value">{pending}</div>
              <div className="stat-label">Pending Review</div>
            </div>
            <div className="stat-card stat-card--success">
              <div className="stat-icon stat-icon--success">✅</div>
              <div className="stat-value">{approved}</div>
              <div className="stat-label">Approved</div>
            </div>
            <div className="stat-card stat-card--danger">
              <div className="stat-icon stat-icon--danger">❌</div>
              <div className="stat-value">{rejected}</div>
              <div className="stat-label">Rejected</div>
            </div>
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="section-header">
              <h3 className="section-title">All Leave Requests</h3>
            </div>
            <LeaveTable
              leaves={leaves}
              showEmployee={true}
              actions={renderActions}
            />
          </>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;
