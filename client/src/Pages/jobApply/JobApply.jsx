import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function JobApply() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleApplySubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const linkedin = form.linkedin.value;
    const resume = form.resume.value;

    const application = {
      job_id: id,
      applicant_name: name,
      applicant_email: email,
      linkedin_url: linkedin,
      resume_url: resume,
    };

    fetch("https://jkv5dn-5000.csb.app/job-applications", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(application),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          // ২. ডাটা সেভ হওয়ার পর সাকসেস মেসেজ এবং নেভিগেট
          Swal.fire({
            title: "Successfully Applied!",
            text: "Your application has been submitted.",
            icon: "success",
            confirmButtonText: "Great",
          }).then(() => {
            form.reset();
            navigate("/MyApplications"); // সাকসেস হওয়ার পর পেজ চেঞ্জ হবে
          });
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        Swal.fire({
          title: "Error!",
          text: "Something went wrong. Please try again.",
          icon: "error",
        });
      });
  };

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden">
        <div className="bg-neutral p-8 text-center">
          <h2 className="text-3xl font-bold">Apply for this Job</h2>
          <p className="mt-2 text-gray-600">
            Fill in the details below to submit your application
          </p>
        </div>

        <form onSubmit={handleApplySubmit} className="p-8 space-y-5">
          {/* Name Field */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-bold text-gray-700">
                Full Name
              </span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              className="input input-bordered focus:input-primary transition-all"
              required
            />
          </div>

          {/* Email Field */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-bold text-gray-700">
                Email Address
              </span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Your email address"
              className="input input-bordered focus:input-primary transition-all"
              required
            />
          </div>

          {/* LinkedIn URL */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-bold text-gray-700">
                LinkedIn Profile URL
              </span>
            </label>
            <input
              type="url"
              name="linkedin"
              placeholder="https://linkedin.com/in/yourprofile"
              className="input input-bordered focus:input-primary transition-all"
              required
            />
          </div>

          {/* Resume/CV Link */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-bold text-gray-700">
                Resume/CV URL
              </span>
            </label>
            <input
              type="url"
              name="resume"
              placeholder="Link to your resume"
              className="input input-bordered focus:input-primary transition-all"
              required
            />
          </div>

          <div className="form-control mt-8">
            <button className="btn btn-neutral w-full text-lg h-14 rounded-xl shadow-lg hover:shadow-xl transition-all">
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
