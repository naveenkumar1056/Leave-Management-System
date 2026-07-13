import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import Login from '../pages/Login.jsx';
import Signup from '../pages/Signup.jsx';
import EmployeeDashboard from '../pages/EmployeeDashboard.jsx';
import ApplyLeave from '../pages/ApplyLeave.jsx';
import LeaveHistory from '../pages/LeaveHistory.jsx';
import AdminDashboard from '../pages/AdminDashboard.jsx';
import NotFound from '../pages/NotFound.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/employee" element={<EmployeeDashboard />} />
      <Route path="/apply" element={<ApplyLeave />} />
      <Route path="/history" element={<LeaveHistory />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
