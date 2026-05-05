import React from "react";
import Header from "../Header/Header"
import Sidebar from "../Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
function Layout() {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}

export default Layout;
