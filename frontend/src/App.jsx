import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Forgot from './pages/Forgot';
import Dashboard from './pages/Dashboard';
import DialysisPage from './pages/Dialysis';
import Medications from './pages/Medications';
import Reports from './pages/Reports';
import Timeline from './pages/Timeline';
import Admissions from './pages/Admissions';
import Profile from './pages/Profile';
import Wellness from './pages/Wellness';

const Wrap = ({ children }) => <Layout>{children}</Layout>;

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot" element={<Forgot />} />
      <Route path="/" element={<ProtectedRoute><Wrap><Dashboard /></Wrap></ProtectedRoute>} />
      <Route path="/dialysis" element={<ProtectedRoute><Wrap><DialysisPage /></Wrap></ProtectedRoute>} />
      <Route path="/medications" element={<ProtectedRoute><Wrap><Medications /></Wrap></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><Wrap><Reports /></Wrap></ProtectedRoute>} />
      <Route path="/timeline" element={<ProtectedRoute><Wrap><Timeline /></Wrap></ProtectedRoute>} />
      <Route path="/admissions" element={<ProtectedRoute><Wrap><Admissions /></Wrap></ProtectedRoute>} />
      <Route path="/wellness" element={<ProtectedRoute><Wrap><Wellness /></Wrap></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Wrap><Profile /></Wrap></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
