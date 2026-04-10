import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

export const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex justify-center items-center">
                <Loader2 className="animate-spin text-[#ff3f6c] w-12 h-12" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export const AdminRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex justify-center items-center">
                <Loader2 className="animate-spin text-[#ff3f6c] w-12 h-12" />
            </div>
        );
    }

    // In a real app we would check for user.role === 'admin'
    // For now we just check if someone is logged in for the admin 
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
