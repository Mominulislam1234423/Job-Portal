import Swal from "sweetalert2";

export default function AddJob() {
  const handleAddJob = (e) => {
    e.preventDefault();
    const form = e.target;

    // ডাটা সংগ্রহ
    const title = form.title.value;
    const company = form.company.value;
    const location = form.location.value;
    const jobType = form.jobType.value;
    const description = form.description.value;
    const company_logo = form.company_logo.value;
    const requirements = form.requirements.value
      .split(",")
      .map((skill) => skill.trim());

    // স্যালারি রেঞ্জ অবজেক্ট তৈরি (এটিই কার্ডের জন্য দরকার)
    const salaryRange = {
      min: parseInt(form.min.value),
      max: parseInt(form.max.value),
      currency: form.currency.value,
    };

    const newJob = {
      title,
      company,
      location,
      jobType,
      salaryRange, // অবজেক্ট হিসেবে পাঠানো হচ্ছে
      description,
      company_logo,
      requirements,
      category: "Marketing",
      hr_email: "admin@example.com",
    };

    // সার্ভারে পাঠানো
    fetch("https://jkv5dn-5000.csb.app/jobs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newJob),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire("Success!", "Job Added Successfully", "success");
          form.reset();
        }
      });
  };

  return (
    <div className="max-w-4xl mx-auto bg-base-100 p-10 shadow-xl rounded-xl my-10 border border-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Post a New Job
      </h2>
      <form
        onSubmit={handleAddJob}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Job Title */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Job Title</span>
          </label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Marketing Specialist"
            className="input input-bordered focus:border-blue-500"
            required
          />
        </div>

        {/* Company Name */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Company Name</span>
          </label>
          <input
            type="text"
            name="company"
            placeholder="e.g. GoatMark Inc"
            className="input input-bordered"
            required
          />
        </div>

        {/* Location */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Location</span>
          </label>
          <input
            type="text"
            name="location"
            placeholder="e.g. Banani, Dhaka"
            className="input input-bordered"
            required
          />
        </div>

        {/* Job Type */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Job Type</span>
          </label>
          <select
            name="jobType"
            className="select select-bordered"
            defaultValue="Remote"
          >
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Remote</option>
            <option>Contract</option>
          </select>
        </div>

        {/* Salary Range - Three Fields */}
        <div className="form-control md:col-span-2">
          <label className="label">
            <span className="label-text font-semibold">Salary Range</span>
          </label>
          <div className="grid grid-cols-3 gap-4">
            <input
              type="number"
              name="min"
              placeholder="Min (e.g. 30000)"
              className="input input-bordered"
              required
            />
            <input
              type="number"
              name="max"
              placeholder="Max (e.g. 50000)"
              className="input input-bordered"
              required
            />
            <select
              name="currency"
              className="select select-bordered"
              defaultValue="bdt"
            >
              <option value="bdt">BDT</option>
              <option value="usd">USD</option>
              <option value="eur">EUR</option>
            </select>
          </div>
        </div>

        {/* Company Logo URL */}
        <div className="form-control md:col-span-2">
          <label className="label">
            <span className="label-text font-semibold">Company Logo URL</span>
          </label>
          <input
            type="url"
            name="company_logo"
            placeholder="https://logo-link.com"
            className="input input-bordered"
            required
          />
        </div>

        {/* Requirements */}
        <div className="form-control md:col-span-2">
          <label className="label">
            <span className="label-text font-semibold">
              Requirements (Comma separated)
            </span>
          </label>
          <input
            type="text"
            name="requirements"
            placeholder="Google Analytics, SEO, Excel"
            className="input input-bordered"
            required
          />
        </div>

        {/* Description */}
        <div className="form-control md:col-span-2">
          <label className="label">
            <span className="label-text font-semibold">Description</span>
          </label>
          <textarea
            name="description"
            className="textarea textarea-bordered h-24"
            placeholder="Join our marketing team to strategize..."
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="form-control md:col-span-2 mt-6">
          <button className="btn bg-blue-600 hover:bg-blue-700 text-white w-full border-none">
            Post Job
          </button>
        </div>
      </form>
    </div>
  );
}
