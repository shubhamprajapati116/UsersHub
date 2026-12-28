import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UserList from "./components/UserList/UserList";
import LoginForm from "./components/LoginForm/LoginForm";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import ForgotPassword from "./components/ForgotPassword/ForgotPassword";
import ResetPassword from "./components/ResetPassword/ResetPassword";
import VerifyEmail from "./components/VerifyEmail/VerifyEmail";
import Profile from "./components/Profile/Profile";
import EditProfile from "./components/EditProfile/EditProfile";
import Settings from "./components/Settings/Settings";
import ChangePassword from "./components/ChangePassword/ChangePassword";
import AddUser from "./components/AddUser/AddUser";
import EditUser from "./components/EditUser/EditUser";
import ViewUser from "./components/ViewUser/ViewUser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/users" replace />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/EditProfile" element={<EditProfile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/change-password" element={<ChangePassword />} />
        <Route path="/admin/users" element={<UserList />} />
        <Route path="/admin/users/addNewUser" element={<AddUser />} />
        <Route path="/admin/users/:id/view" element={<ViewUser />} />
        <Route path="/admin/users/:id/userEdit" element={<EditUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
