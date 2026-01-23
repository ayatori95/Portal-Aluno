import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, role }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return <Navigate to="/" />;
    }

    if (role && user.role !== role) {
        // If user has wrong role, redirect to their correct dashboard
        return <Navigate to={user.role === 'TEACHER' ? '/teacher' : '/student'} />;
    }

    return children;
};

export default PrivateRoute;
