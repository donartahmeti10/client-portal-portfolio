import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  // --------------------------------------------------
  // SESSION RESTORE
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900" />

          <p className="text-sm text-zinc-500">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // NOT AUTHENTICATED
  // --------------------------------------------------

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // --------------------------------------------------
  // ROLE CHECK
  // --------------------------------------------------

  if (role && user.role !== role) {
    if (user.role === "ADMIN") {
      return (
        <Navigate
          to="/admin"
          replace
        />
      );
    }

    if (user.role === "COMPANY") {
      return (
        <Navigate
          to="/company"
          replace
        />
      );
    }

    if (user.role === "CLIENT") {
      return (
        <Navigate
          to="/"
          replace
        />
      );
    }

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // --------------------------------------------------
  // AUTHORIZED
  // --------------------------------------------------

  return children;
};

export default ProtectedRoute;