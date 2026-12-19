import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const CompanyLayout = () => {
  const { user } = useAuth();
  const location = useLocation();

  const hideSidebarRoutes = [];
  const shouldHideGlobalSidebar = hideSidebarRoutes.includes(location.pathname);

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {!shouldHideGlobalSidebar && <Sidebar role="company" />}

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar user={user} role="company" />

        <main
          className={
            shouldHideGlobalSidebar
              ? "flex-1 min-w-0 p-0"
              : "flex-1 min-w-0 p-4 md:p-8"
          }
        >
          <Outlet />
        </main>

        {!shouldHideGlobalSidebar && <Footer />}
      </div>
    </div>
  );
};

export default CompanyLayout;