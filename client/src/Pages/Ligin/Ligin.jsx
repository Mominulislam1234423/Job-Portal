import { useContext, useState } from "react";
import AuthContext from "../../Provider/AuthContext/AuthContext";
import { useNavigate, Link, useLocation } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {
  const { googleSignIn, signInUser } = useContext(AuthContext); // ধরি আপনার context-এ signInUser ফাংশন আছে
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");

  // প্রাইভেট রাউট থেকে আসলে সেই পেজে ফেরত পাঠানোর জন্য
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    // signInUser হচ্ছে Firebase এর signInWithEmailAndPassword
    signInUser(email, password)
      .then((result) => {
        console.log("Login Success:", result.user);
        Swal.fire({
          title: "Welcome Back!",
          text: "Login Successful",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
        navigate(from, { replace: true });
      })
      .catch((error) => {
        setError("Invalid email or password. Please try again.");
        console.error("Error:", error.message);
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log("Google Login Success:", result.user);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full p-4 max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-3xl font-bold text-center mt-4">Login Now!</h1>

          <div className="card-body">
            <form onSubmit={handleSubmit} className="form-control gap-2">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className="input input-bordered"
                  placeholder="your email"
                  required
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  name="password"
                  className="input input-bordered"
                  placeholder="your password"
                  required
                />
                <label className="label">
                  <a href="#" className="label-text-alt link link-hover">
                    Forgot password?
                  </a>
                </label>
              </div>

              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

              <button className="btn btn-neutral mt-4">Login</button>
            </form>

            <p className="text-center text-sm mt-4">
              New to this site?{" "}
              <Link to="/register" className="text-blue-600 font-bold link">
                Register
              </Link>
            </p>

            <div className="divider">OR</div>

            <button
              onClick={handleGoogleSignIn}
              className="btn btn-outline btn-primary w-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 488 512"
                className="w-4 h-4 mr-2"
                fill="currentColor"
              >
                <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
              </svg>
              Login with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
