import React from "react";
import { Link } from "react-router-dom";
import { FilePlusCornerIcon, FolderSearch2, Settings } from "lucide-react";

function Home() {
  return (
    <section className="w-screen h-screen flex justify-center text-center home-bg">
      <div className="m-auto content flex flex-col">
        <h4 className="text-2xl font-bold">Result System</h4>
        <p className="text-md mb-12">
          Welcome back! Choose an option below to continue
        </p>
        <div className="flex space-x-8">
          <Link
            to={"/templates"}
            className=" home-btn bg-blue-400 hover:bg-blue-500"
          >
            <FilePlusCornerIcon
              strokeWidth={1}
              size={40}
              className="mx-auto mb-2"
            />
            Templates
          </Link>
          <button className="home-btn bg-emerald-400 hover:bg-emerald-300">
            <FolderSearch2 strokeWidth={1} size={40} className="mx-auto mb-2" />
            Saved Results
          </button>
          <button className="home-btn bg-purple-400 hover:bg-purple-500">
            <Settings strokeWidth={1} size={40} className="mx-auto mb-2" />
            Settings
          </button>
        </div>
      </div>
    </section>
  );
}

export default Home;
