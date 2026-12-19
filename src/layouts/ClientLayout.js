import React from "react";
import {
  Outlet,
  useLocation,
} from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { useAuth } from "../context/AuthContext";

import {
  ClientThemeProvider,
  useClientTheme,
} from "../context/ClientThemeContext";

const ClientLayoutInner = () => {
  const { user } = useAuth();
  const location = useLocation();
  const { theme } = useClientTheme();

  // Pages that use their own full-width layout
  const hideSidebarRoutes = [
    "/",
    "/files",
    "/profile",
    "/client-requests",
  ];

  const shouldHideGlobalSidebar =
    hideSidebarRoutes.includes(
      location.pathname
    );

  return (
    <div
      className={`flex min-h-screen ${
        theme === "dark"
          ? "bg-[#0f1115]"
          : "bg-zinc-50"
      }`}
    >
      {!shouldHideGlobalSidebar && (
        <Sidebar
          role={user?.role || "client"}
          theme={theme}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          user={user}
          role="client"
          enableThemeToggle
        />

        <main
          className={
            shouldHideGlobalSidebar
              ? "flex-1 min-w-0 p-0"
              : "flex-1 min-w-0 p-4 md:p-8"
          }
        >
          <Outlet
            context={{
              theme,
            }}
          />
        </main>

        {!shouldHideGlobalSidebar && (
          <Footer />
        )}
      </div>
    </div>
  );
};

const ClientLayout = () => {
  return (
    <ClientThemeProvider>
      <ClientLayoutInner />
    </ClientThemeProvider>
  );
};

export default ClientLayout;