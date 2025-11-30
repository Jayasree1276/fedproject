import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return <Navigate to="/" />;  // send to login
  }

  const user = JSON.parse(storedUser);

  // user must have a role
  if (!user.role) {
    return <Navigate to="/not-authorized" />;
  }

  // check if role matches
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/not-authorized" />;
  }

  return children;
}
