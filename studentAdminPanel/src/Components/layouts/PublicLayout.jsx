import React from "react";
import PublicHeader from "../Header/PublicHeader";
import { Outlet } from "react-router-dom";

function PublicLayout() {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300">
        <PublicHeader />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default PublicLayout;
