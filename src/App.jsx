import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import ResetPassword from "./pages/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import ResetPasswordSuccess from "./pages/ResetPasswordSuccess";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route
          path="/reset-password-success"
          element={
            <ProtectedRoute
              condition={sessionStorage.getItem("canAccessResetSuccess") === "true"}
            >
              <ResetPasswordSuccess />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route
          path="/change-password"
          element={
            <ProtectedRoute
              condition={localStorage.getItem("canChangePassword") === "true"}
            >
              <ChangePassword />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
