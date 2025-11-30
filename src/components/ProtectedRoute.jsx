import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const userJson = localStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  // If no user, redirect to login
  if (!user) return <Navigate to="/" replace />;

  // If allowedRoles is passed and user role doesn't match, redirect
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/not-authorized" replace />;
  }

  // Otherwise render the protected children
  return children;
}