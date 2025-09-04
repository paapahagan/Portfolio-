const FeaturedProjects = () => {
  return (
    <section className="h-screen bg-[#FBFBFB] dark:bg-[#1E1E1E]" id="projects">
      <div className="w-4/5 mx-auto ">
        <div className="flex items-center gap-x-5 pt-10">
          <svg
            width="20"
            height="2"
            viewBox="0 0 16 2"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="16" height="2" fill="#D9D9D9" />
          </svg>
          <p className="uppercase text-gray-500 tracking-[0.25em]">My works</p>
        </div>
        <h2 className="mb-20 text-2xl font-bold hidden">Featured Projects</h2>
        <div>
          <div className="px-5 py-5 md:flex lg:flex justify-center">
            <div className="px-5 py-5">
              <a href="https://www.swifttransport.app/merchant">
                <img
                  src="swift.png "
                  className="  transition ease-in-out hover:-translate-y-2 hover:scale-105 duration-300"
                />
                <p className="text-slate-400 mt-2 font-bold hover:text-white">
                  Web Application
                </p>
                <p className="text-xl text-slate-400 font-bold hover:text-white">
                  Swift Transport
                </p>
              </a>
              <p className="text-sm text-slate-500">Tech Stack</p>
              <p className="text-sm text-slate-500">Next js, Typescript</p>
            </div>
            <div className="px-5 py-5">
              <a href="https://justicelocator.com/">
                <img
                  src="l.png"
                  className=" transition ease-in-out hover:-translate-y-2 hover:scale-105 duration-300 "
                />
                <p className="text-slate-400 mt-2 font-bold hover:text-white">
                  Web development
                </p>
                <p className="text-xl text-slate-400 font-bold hover:text-white">
                  African Foresight Group
                </p>
              </a>
              <p className="text-sm text-slate-500">Tech Stack</p>
              <p className="text-sm text-slate-500">
                React js, Type script, Redux
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
