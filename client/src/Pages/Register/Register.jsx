import { useContext, useState } from "react";
import AuthContext from "../../Provider/AuthContext/AuthContext";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'; 

export default function Register() {
  const { googleSignIn, createUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); 

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    createUser(email, password)
      .then((result) => {
        console.log("Success:", result.user);
        Swal.fire({
            title: 'Success!',
            text: 'Registration Successful',
            icon: 'success',
            confirmButtonText: 'OK'
        });
        form.reset();
        navigate("/");
      })
      .catch((error) => {
        setError(error.message);
        console.error("Error:", error.code);
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log("Google Login Success:", result.user);
        navigate("/");
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full p-4 max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-3xl font-bold text-center mt-4">Register Now!</h1>
          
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
                  placeholder="email"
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
                  placeholder="password"
                  required
                />
              </div>

              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

              <button className="btn btn-neutral mt-4">Register</button>
            </form>

            <div className="divider">OR</div>

            <button
              onClick={handleGoogleSignIn}
              className="btn btn-outline btn-primary w-full"
            >
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}