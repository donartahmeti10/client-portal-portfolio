import React from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* ADMIN SIDEBAR */}
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* NAVBAR */}
        <Navbar
          user={user}
          role="admin"
        />

        {/* PAGE CONTENT */}
        <main className="min-w-0 flex-1 p-4 md:p-8">
          <Outlet />
        </main>

        {/* FOOTER */}
        <Footer />
      </div>
    </div>
  );
};

export default AdminLayout;