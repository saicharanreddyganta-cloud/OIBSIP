import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function AdminRoute({ children }) {
  const { isAuthenticated, user } = useSelector(state => state.auth);

  if (!isAuthenticated || user?.role !== 'ADMIN') {
    return <Navigate to="/" />;
  }

  return children;
}
