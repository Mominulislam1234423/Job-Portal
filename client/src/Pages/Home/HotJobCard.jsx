import { Link } from "react-router-dom";

export default function HotJobCard({ job }) {
  const {
    _id,
    title,
    company,
    company_logo,
    requirements,
    description,
    location,
    salaryRange,
    jobType,
  } = job;

  return (
    <div className="card w-full max-w-sm bg-gray-100 hover:bg-white border border-blue-50 shadow-sm p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div className="bg-blue-50 p-2 rounded-xl">
            <img
              src={company_logo}
              className="w-12 h-12 object-contain"
              alt={company}
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{company}</h2>
            <p className="flex items-center text-sm text-slate-400 gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
              {location}
            </p>
          </div>
        </div>
        <div className="text-emerald-400 mt-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path
              fillRule="evenodd"
              d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.704l1.991-8.308H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-extrabold text-black leading-tight">
          {title}
        </h3>
        <div className="flex items-center gap-4 mt-2 text-xs text-slate-400 font-medium">
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a23.905 23.905 0 0 0-3.375-.351M20.25 14.15a23.92 23.92 0 0 1-3.375.351m.625-7.232V4.875c0-.621-.504-1.125-1.125-1.125H7.875c-.621 0-1.125.504-1.125 1.125v1.893m3.375-1.926h5.625m-8.25 0h.008v.008H6.75V4.125Z"
              />
            </svg>
            {jobType}
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500 leading-relaxed line-clamp-2 min-h-[40px]">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mt-5 min-h-[80px]">
        {requirements.map((skill, index) => (
          <div
            key={index}
            className="badge badge-ghost bg-slate-100 border-none py-3 text-slate-600 font-medium"
          >
            {skill}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-5 flex justify-between items-center">
        <div className="flex items-baseline">
          <span className="text-lg font-bold text-blue-600">
            ${salaryRange?.min} - ${salaryRange?.max}{" "}
            {salaryRange?.currency?.toUpperCase() || "USD"}
          </span>
        </div>
        <Link to={`/jobs/${_id}`}>
          <button className="btn btn-sm h-10 px-5 bg-blue-100 hover:bg-blue-600 hover:text-white border-none text-blue-700 font-bold rounded-lg normal-case transition-colors">
            Apply Now
          </button>
        </Link>
      </div>
    </div>
  );
}
