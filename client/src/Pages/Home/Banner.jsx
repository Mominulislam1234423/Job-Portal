import React from "react";

const Banner = () => {
  return (
    <div className="hero min-h-[600px] bg-base-100 lg:px-20 py-8">
      <div className="hero-content flex-col lg:flex-row gap-12 items-center">
        <div className="w-full lg:w-1/2 text-left">
          <h1 className="text-3xl lg:text-4xl font-bold leading-tight text-neutral">
            The <span className="text-blue-600">Easiest Way</span> <br />
            to Get Your <br /> New Job
          </h1>
          <p className="py-6 text-gray-500 text-lg max-w-lg">
            Each month, more than 3 million job seekers turn to website in their
            search for work, making over 140,000 applications every single day.
          </p>

          <div className="bg-white text-black shadow-xl rounded-2xl flex flex-col md:flex-row items-center gap-3 border border-base-200 w-full mt-4">
            <div className="flex items-center gap-2 w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100">
              <select className="select select-ghost w-full focus:bg-transparent">
                <option disabled selected>
                  Industry
                </option>
                <option>Software</option>
              </select>
            </div>
            <div className="flex items-center gap-2 w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100">
              <select className="select select-ghost w-full focus:bg-transparent">
                <option disabled selected>
                  Location
                </option>
                <option>Dhaka</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Your keyword..."
              className="input input-ghost flex-grow w-full focus:bg-transparent"
            />
            <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 border-none px-10 text-white rounded-xl w-full md:w-auto">
              Search
            </button>
          </div>
        </div>

        <div className="w-full mb-8 lg:w-1/2 relative flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative z-10 border-[12px] border-blue-50/50 rounded-[50px] overflow-hidden w-[260px] h-[280px] lg:w-[420px] lg:h-[400px] shadow-lg">
            <img
              src="https://jobbox-html-frontend.vercel.app/assets/imgs/page/homepage1/banner1.png"
              className="w-full h-full object-cover"
              alt="Main"
            />
          </div>

          <div className="absolute bottom-[-60px] left-[50%] lg:left[-10px] z-20 border-[10px] border-white rounded-[40px] overflow-hidden w-[200px] h-[180px] lg:w-[320px] lg:h-[240px] shadow-2xl">
            <img
              src="https://jobbox-html-frontend.vercel.app/assets/imgs/page/homepage1/banner2.png"
              className="w-full h-full object-cover"
              alt="Small"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
