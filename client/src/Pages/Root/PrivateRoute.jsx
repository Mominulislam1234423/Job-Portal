import { useContext } from "react";
import AuthContext from "../../Provider/AuthContext/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

export default function PrivateRoute({ children }) {
  // loading স্টেটটি এখানে নিয়ে আসুন
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // ১. যদি ডাটা এখনো লোড হতে থাকে, তবে এখানে আটকে দিন
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-bars loading-lg"></span>
      </div>
    );
  }

  // ২. যদি ইউজার থাকে, তবে তাকে গন্তব্যে যেতে দিন
  if (user) {
    return children;
  }

  // ৩. ইউজার না থাকলে লগইন বা রেজিস্টার পেজে পাঠান (এবং আগের লোকেশন মনে রাখুন)
  return <Navigate to="/register" state={location.pathname}></Navigate>;
}
