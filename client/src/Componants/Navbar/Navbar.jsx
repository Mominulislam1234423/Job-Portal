import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../../Provider/AuthContext/AuthContext";

export default function Navbar() {
  // context থেকে user এবং logOut ফাংশনটি নিয়ে আসলাম
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("Logged out successfully");
      })
      .catch((error) => {
        console.error("Logout error:", error.message);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/MyApplications">MyApplications</NavLink>
      </li>
      <li>
        <NavLink to="/AddJob">AddJob</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl">
          JobPortal
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end gap-2">
        {user ? (
          <>
            <button
              onClick={handleLogOut}
              className="btn btn-outline btn-error"
            >
              Log Out
            </button>
          </>
        ) : (
          <>
            <Link to="/register" className="btn btn-ghost">
              Register
            </Link>
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
