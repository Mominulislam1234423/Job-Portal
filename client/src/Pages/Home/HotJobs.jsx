import { useEffect, useState } from "react";
import HotJobCard from "./HotJobCard";

export default function HotJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("https://jkv5dn-5000.csb.app/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {jobs.map((job) => (
          <HotJobCard job={job}></HotJobCard>
        ))}
      </div>
    </div>
  );
}
