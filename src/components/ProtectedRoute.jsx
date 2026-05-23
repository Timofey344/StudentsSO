import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  console.log('🛡️ ProtectedRoute:', { user, loading, path: location.pathname });

  if (loading) {
    console.log('⏳ Loading...');
    return (
      <div className="flex h-screen items-center justify-center bg-navy-900">
        <Loader2 className="h-10 w-10 animate-spin text-accent-cyan" />
      </div>
    );
  }

  if (!user) {
    console.log('❌ No user, redirecting to /auth');
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  console.log('✅ User authenticated, rendering children');
  return children;
}