import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ condition, children }) {
  if (!condition) {
    return <Navigate to="/" replace />;
  }
  return children;
}
