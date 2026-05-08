import { useLoaderData, Link } from "react-router-dom";

export default function JobDetail() {
  const job = useLoaderData();

  const {
    title,
    location,
    jobType,
    category,
    applicationDeadline,
    salaryRange,
    description,
    company,
    requirements,
    responsibilities,
    hr_email,
    hr_name,
    company_logo,
  } = job;

  return (
    <div className="min-h-screen  py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 p-3 bg-white rounded-2xl shadow-md border border-gray-50 flex items-center justify-center">
              <img
                src={company_logo}
                alt={company}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-800">{title}</h1>
              <p className="text-blue-600 font-medium text-lg">{company}</p>
              <div className="flex gap-2 mt-2">
                <span className="badge badge-ghost font-semibold">
                  {jobType}
                </span>
                <span className="badge badge-primary badge-outline font-semibold">
                  {category}
                </span>
              </div>
            </div>
          </div>

          <div className="text-left md:text-right">
            <h3 className="text-2xl font-bold text-green-600">
              {salaryRange?.min} - {salaryRange?.max}{" "}
              <span className="uppercase">{salaryRange?.currency}</span>
            </h3>
            <p className="text-gray-400 font-medium">
              Deadline: {applicationDeadline}
            </p>
          </div>
        </div>

        {/* নিচের সেকশন: ডিটেইলস */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* বাম পাশ - মূল বিবরণ */}
          <div className="md:col-span-2 space-y-8">
            <section>
              <h4 className="text-xl font-bold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">
                Job Description
              </h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                {description}
              </p>
            </section>

            <section>
              <h4 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
                Requirements
              </h4>
              <div className="flex flex-wrap gap-2">
                {requirements?.map((req, index) => (
                  <span
                    key={index}
                    className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-lg text-sm font-semibold border border-blue-100"
                  >
                    {req}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
                Responsibilities
              </h4>
              <ul className="grid grid-cols-1 gap-3">
                {responsibilities?.map((res, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-600"
                  >
                    <span className="text-blue-500 mt-1">✔</span> {res}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* ডান পাশ - সাইডবার */}
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
                Job Summary
              </h4>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-xs">Location</p>
                  <p className="font-bold text-gray-700">{location}</p>
                </div>
                <div className="divider m-0"></div>
                <div>
                  <p className="text-gray-400 text-xs">Contact Person</p>
                  <p className="font-bold text-gray-700">{hr_name}</p>
                  <p className="text-sm text-gray-500">{hr_email}</p>
                </div>
              </div>

              <Link
                to={`/jobApply/${job._id}`}
                className="btn btn-primary w-full mt-8 rounded-xl text-white font-bold tracking-wide"
              >
                Apply Now
              </Link>
            </div>

            <Link to="/jobs" className="btn btn-ghost w-full text-gray-400">
              Back to List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
