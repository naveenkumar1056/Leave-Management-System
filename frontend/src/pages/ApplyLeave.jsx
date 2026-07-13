import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import LeaveForm from '../components/LeaveForm.jsx';
import { applyLeave } from '../services/leaveService';

function ApplyLeave() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSubmit = async (formData) => {
    setMessage({ type: '', text: '' });
    setLoading(true);

    try {
      const leaveData = {
        leaveType: formData.leaveType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason,
        userId: user.id,
      };

      await applyLeave(leaveData);
      setMessage({
        type: 'success',
        text: '🎉 Leave application submitted successfully!',
      });
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'Failed to submit leave application.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">Apply for Leave</h1>
          <p className="page-subtitle">
            Fill in the details below to submit your leave request.
          </p>
        </div>

        {message.text && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="card">
          <LeaveForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </>
  );
}

export default ApplyLeave;
