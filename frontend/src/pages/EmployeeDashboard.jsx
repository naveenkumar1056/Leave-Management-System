import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Loader from '../components/Loader.jsx';
import { getMyLeaves } from '../services/leaveService';

function EmployeeDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchLeaves = async () => {
      try {
        const data = await getMyLeaves(user.id);
        // Sort by start date descending
        data.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
        setLeaves(data);
      } catch (err) {
        console.error('Failed to load leave history', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, [navigate]); // Intentionally omitting user to prevent infinite loops, checking inside useEffect instead

  if (!user) {
    return null;
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const toTitleCase = (str) => {
    if (!str) return '';
    return str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const pendingCount = leaves.filter((l) => l.status === 'PENDING').length;
  const approvedCount = leaves.filter((l) => l.status === 'APPROVED').length;
  const recentLeaves = leaves.slice(0, 5);

  return (
    <>
      <Navbar />
      <div className="page-container" style={{ maxWidth: '1200px', paddingTop: '24px' }}>
        {/* Hero welcome */}
        <div className="dashboard-hero" style={{ marginBottom: '24px' }}>
          <div className="dashboard-hero-content">
            <p style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '1rem', fontWeight: 500 }}>
              {getGreeting()}
            </p>
            <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Welcome back, {toTitleCase(user.name)} 👋</h2>
            <p>Manage your leave applications from your personal dashboard.</p>
            <div style={{ marginTop: '16px', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              Role: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{toTitleCase(user.role)}</span>
            </div>
          </div>
        </div>

        {/* Dashboard Statistics */}
        {!loading && (
          <div className="stats-grid" style={{ marginBottom: '32px' }}>
            <div className="stat-card stat-card--primary">
              <div className="stat-value">{leaves.length}</div>
              <div className="stat-label">Total Leaves</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px', marginBottom: 0 }}>Total leave applications</p>
            </div>
            <div className="stat-card stat-card--warning">
              <div className="stat-value">{pendingCount}</div>
              <div className="stat-label" style={{ color: 'var(--warning)' }}>Pending</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px', marginBottom: 0 }}>Awaiting approval</p>
            </div>
            <div className="stat-card stat-card--success">
              <div className="stat-value">{approvedCount}</div>
              <div className="stat-label" style={{ color: 'var(--success)' }}>Approved</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px', marginBottom: 0 }}>Successfully approved</p>
            </div>
          </div>
        )}

        {/* Quick action cards */}
        <div className="section-header" style={{ marginBottom: '16px' }}>
          <h3 className="section-title">Quick Actions</h3>
        </div>

        <div className="action-card-grid" style={{ marginTop: 0, marginBottom: '32px' }}>
          <div className="action-card" onClick={() => navigate('/apply')} style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="action-card-icon action-card-icon--primary">📝</div>
            <h3>Apply for Leave</h3>
            <p style={{ flexGrow: 1 }}>Submit a new leave request with just a few clicks.</p>
            <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '16px' }} onClick={(e) => { e.stopPropagation(); navigate('/apply'); }}>
              Apply Now →
            </button>
          </div>

          <div className="action-card" onClick={() => navigate('/history')} style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="action-card-icon action-card-icon--info">📜</div>
            <h3>View Leave History</h3>
            <p style={{ flexGrow: 1 }}>Track all your past and pending leave applications.</p>
            <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '16px' }} onClick={(e) => { e.stopPropagation(); navigate('/history'); }}>
              View History →
            </button>
          </div>
        </div>

        {/* Recent Leave Requests */}
        <div className="section-header" style={{ marginBottom: '16px' }}>
          <h3 className="section-title">Recent Leave Requests</h3>
        </div>

        {loading ? (
          <Loader />
        ) : recentLeaves.length === 0 ? (
          <div className="empty-state" style={{ padding: '40px 20px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)' }}>
            <p style={{ margin: 0 }}>No leave requests found.</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLeaves.map((leave) => (
                  <tr key={leave.id}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{leave.leaveType}</td>
                    <td>{leave.startDate}</td>
                    <td>{leave.endDate}</td>
                    <td>
                      <StatusBadge status={leave.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default EmployeeDashboard;
