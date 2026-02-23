import React from "react";
import { Outlet } from "react-router-dom";

function MainApp() {
  return (
    <section className="w-screen h-screen flex justify-center home-bg font-saira-regular">
      <div className="m-auto content flex flex-col w-11/12 bg-white h-11/12 opacity-95 rounded-xl">
        <Outlet />
      </div>
    </section>
  );
}

export default MainApp;
