import React, {
  Suspense,
  useEffect,
  useState,
} from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { IntlProvider } from "react-intl";
import { useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";

import ScrollToTop from "./ScrollToTop";
import { translate } from "./translation/translate";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

// --------------------------------------------------
// AUTH
// --------------------------------------------------

import Login from "./components/Login";
import Signup from "./components/Signup";
import OTP from "./components/OTP";
import Profile from "./components/Profile";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";

// --------------------------------------------------
// LAYOUTS
// --------------------------------------------------

import ClientLayout from "./layouts/ClientLayout";
import CompanyLayout from "./layouts/CompanyLayout";
import AdminLayout from "./layouts/AdminLayout";

// --------------------------------------------------
// CLIENT
// --------------------------------------------------

import Home from "./components/Home";
import Messages from "./components/pages/Messages";
import ClientDocumentsPage from "./components/file-manager/ClientDocumentsPage";
import ClientRequestsPage from "./components/client-requests/ClientRequestsPage";

// --------------------------------------------------
// COMPANY
// --------------------------------------------------

import CompanyDashboard from "./components/CompanyDashboard";
import CompanyFiles from "./components/pages/CompanyFiles";
import CompanyMessages from "./components/pages/CompanyMessages";

// --------------------------------------------------
// ADMIN
// --------------------------------------------------

import AdminDashboard from "./components/admin/AdminDashboard";
import AdminUsers from "./components/admin/AdminUsers";
import AdminAuditLogs from "./components/admin/AdminAuditLogs";
import AdminCompanies from "./components/admin/AdminCompanies";

function App() {
  const language = useSelector(
    (state) => state.language.language
  );

  const [showLoader, setShowLoader] =
    useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);

    return () =>
      clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />

        <Suspense>
          <IntlProvider
            locale={language}
            messages={translate[language]}
            defaultLocale="en"
          >
            <ScrollToTop />

            <Routes>
              {/* --------------------------------------------------
                  DEFAULT ROUTE
              -------------------------------------------------- */}

              <Route
                path="/"
                element={
                  <Navigate
                    to="/login"
                    replace
                  />
                }
              />

              {/* --------------------------------------------------
                  AUTH ROUTES
              -------------------------------------------------- */}

              <Route
                path="/login"
                element={<Login />}
              />

              <Route
                path="/signup"
                element={<Signup />}
              />

              <Route
                path="/otp"
                element={<OTP />}
              />

              <Route
                path="/forgot-password"
                element={
                  <ForgotPassword />
                }
              />

              <Route
                path="/reset-password"
                element={
                  <ResetPassword />
                }
              />

              {/* --------------------------------------------------
                  CLIENT ROUTES
              -------------------------------------------------- */}

              <Route
                element={
                  <ProtectedRoute role="CLIENT">
                    <ClientLayout />
                  </ProtectedRoute>
                }
              >
                <Route
                  index
                  element={<Home />}
                />

                <Route
                  path="messages"
                  element={<Messages />}
                />

                <Route
                  path="profile"
                  element={<Profile />}
                />

                <Route
                  path="files"
                  element={
                    <ClientDocumentsPage />
                  }
                />

                <Route
                  path="client-requests"
                  element={
                    <ClientRequestsPage />
                  }
                />
              </Route>

              {/* --------------------------------------------------
                  COMPANY ROUTES
              -------------------------------------------------- */}

              <Route
                path="/company"
                element={
                  <ProtectedRoute role="COMPANY">
                    <CompanyLayout />
                  </ProtectedRoute>
                }
              >
                <Route
                  index
                  element={
                    <CompanyDashboard />
                  }
                />

                <Route
                  path="files"
                  element={
                    <CompanyFiles />
                  }
                />

                <Route
                  path="messages"
                  element={
                    <CompanyMessages />
                  }
                />
              </Route>

              {/* --------------------------------------------------
                  ADMIN ROUTES
              -------------------------------------------------- */}

              <Route
                path="/admin"
                element={
                  <ProtectedRoute role="ADMIN">
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route
                  index
                  element={
                    <AdminDashboard />
                  }
                />

                <Route
                  path="users"
                  element={
                    <AdminUsers />
                  }
                />

                <Route
                  path="audit-logs"
                  element={
                    <AdminAuditLogs />
                  }
                />

                <Route
                  path="companies"
                  element={
                    <AdminCompanies />
                  }
                />
              </Route>
            </Routes>
          </IntlProvider>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;