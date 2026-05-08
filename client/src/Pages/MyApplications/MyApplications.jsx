import { useContext, useEffect, useState } from "react";
import AuthContext from "../../Provider/AuthContext/AuthContext";
import axios from "axios";

export default function MyApplications() {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (user?.email) {
      // fetch(`https://jkv5dn-5000.csb.app/job-applications?email=${user.email}`)
      //   .then((res) => res.json())
      //   .then((data) => {
      //     setJobs(data);
      //   })
      //   .catch((error) => console.error("Error fetching data:", error));

      axios
        .get(
          `https://jkv5dn-5000.csb.app/job-applications?email=${user.email}`,
          {
            withCredentials: true,
          }
        )
        .then((res) => setJobs(res.data));
    }
  }, [user?.email]);

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">My Applications: {jobs.length}</h2>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Title</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={
                            job.company_logo ||
                            "https://via.placeholder.com/150"
                          }
                          alt="Company Logo"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{job.company}</div>
                    </div>
                  </div>
                </td>
                <td>
                  {job.title}
                  <br />
                  <span className="badge badge-ghost badge-sm">
                    {job.location || "Remote"}
                  </span>
                </td>
                <td>Pending</td>{" "}
                <th>
                  <button className="btn btn-ghost btn-xs">details</button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
