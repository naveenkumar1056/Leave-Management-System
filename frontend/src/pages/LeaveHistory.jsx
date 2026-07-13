import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import LeaveTable from '../components/LeaveTable.jsx';
import Loader from '../components/Loader.jsx';
import { getMyLeaves } from '../services/leaveService';

function LeaveHistory() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchLeaves = async () => {
      try {
        const data = await getMyLeaves(user.id);
        setLeaves(data);
      } catch (err) {
        setError('Failed to load leave history.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, []);

  if (!user) return null;

  const pending = leaves.filter((l) => l.status === 'PENDING').length;
  const approved = leaves.filter((l) => l.status === 'APPROVED').length;
  const rejected = leaves.filter((l) => l.status === 'REJECTED').length;

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">Leave History</h1>
          <p className="page-subtitle">
            A complete overview of all your leave applications.
          </p>
        </div>

        {!loading && leaves.length > 0 && (
          <div className="stats-grid">
            <div className="stat-card stat-card--primary">
              <div className="stat-icon stat-icon--primary">📋</div>
              <div className="stat-value">{leaves.length}</div>
              <div className="stat-label">Total Requests</div>
            </div>
            <div className="stat-card stat-card--warning">
              <div className="stat-icon stat-icon--warning">⏳</div>
              <div className="stat-value">{pending}</div>
              <div className="stat-label">Pending</div>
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
              <h3 className="section-title">All Applications</h3>
            </div>
            <LeaveTable leaves={leaves} showEmployee={false} />
          </>
        )}
      </div>
    </>
  );
}

export default LeaveHistory;
