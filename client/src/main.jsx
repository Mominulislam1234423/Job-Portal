import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router/dom";
import Root from "./Pages/Root/Root.jsx";
import Home from "./Pages/Home/Home.jsx";
import Errorpage from "./Pages/Errorpage/Errorpage.jsx";
import AuthProvider from "./Provider/AuthProvider/AuthProvider.jsx";
import { createBrowserRouter } from "react-router-dom";
import Register from "./Pages/Register/Register.jsx";
import JobDetail from "./Pages/jobDetails/JobDetails.jsx";
import PrivateRoute from "./Pages/Root/PrivateRoute.jsx";
import JobApply from "./Pages/jobApply/JobApply.jsx";
import Login from "./Pages/Ligin/Ligin.jsx";
import MyApplications from "./Pages/MyApplications/MyApplications.jsx";
import AddJob from "./Pages/AddJob/AddJob.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <Errorpage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/MyApplications",
        element: (
          <PrivateRoute>
            <MyApplications />
          </PrivateRoute>
        ),
      },
      {
        path: "/AddJob",
        element: (
          <PrivateRoute>
            <AddJob />
          </PrivateRoute>
        ),
      },
      {
        path: "/jobs/:id",
        element: (
          <PrivateRoute>
            <JobDetail />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`https://jkv5dn-5000.csb.app/jobs/${params.id}`),
      },
      {
        path: "/jobApply/:id",
        element: <JobApply />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
