import { ReactNode, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import useAuth from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface AdminRouteProps {
  children: ReactNode;
}

/** Shown instead of a blank page while the browser is on its way elsewhere. */
const Redirecting = ({ to, label }: { to: string; label: string }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6 text-center">
    <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
    <p className="text-sm text-gray-600">{label}</p>
    <a href={to} className="text-sm font-medium text-purple-600 underline">
      Continue
    </a>
  </div>
);

const AdminRoute = ({ children }: AdminRouteProps) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const [location, setLocation] = useLocation();

  // The admin area is reached by a full page load as often as by client-side
  // navigation, so the redirect must fire exactly once per outcome rather than
  // on every render the effect's dependencies change.
  const redirected = useRef(false);

  const isAdmin = isAuthenticated && user?.role === 'admin';
  const loginHref = `/login?redirect=${encodeURIComponent(location)}`;

  useEffect(() => {
    if (isLoading || redirected.current) return;

    if (!isAuthenticated) {
      redirected.current = true;
      // A token that no longer resolves to a user only confuses the login
      // page, so clear it on the way out.
      localStorage.removeItem('authToken');
      setLocation(loginHref);
      return;
    }

    if (user?.role !== 'admin') {
      redirected.current = true;
      setLocation('/');
    }
  }, [isAuthenticated, user, isLoading, loginHref, setLocation]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirecting to={loginHref} label="Please sign in to open the admin panel." />;
  }

  if (user?.role !== 'admin') {
    return <Redirecting to="/" label="This account does not have admin access." />;
  }

  return <>{children}</>;
};

export default AdminRoute;
