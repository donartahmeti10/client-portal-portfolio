import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  RefreshCw,
  Eye,
  X,
  Building2,
  UserRound,
  Power,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminUsers = () => {
  const {
    getAdminUsers,
    getAdminUser,
    updateAdminUserStatus,
    updateAdminUserCompany,
    getAdminCompanies,
  } = useAuth();

  const [users, setUsers] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [companies, setCompanies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [companiesLoading, setCompaniesLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [companyId, setCompanyId] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);

  const [selectedUser, setSelectedUser] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  const [selectedCompanyId, setSelectedCompanyId] = useState("");

  // --------------------------------------------------
  // LOAD USERS
  // --------------------------------------------------

  const loadUsers = async (requestedPage = page) => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminUsers({
        page: requestedPage,
        pageSize,
        role: role || undefined,
        status: status || undefined,
        companyId: companyId || undefined,
      });

      const list =
        response?.items ??
        response?.data?.items ??
        response?.data?.data ??
        response?.data ??
        [];

      setUsers(Array.isArray(list) ? list : []);

      const nextTotalItems = Number(
        response?.totalItems ??
          response?.data?.totalItems ??
          list.length
      );

      const nextTotalPages = Number(
        response?.totalPages ??
          response?.data?.totalPages ??
          Math.max(
            1,
            Math.ceil(nextTotalItems / pageSize)
          )
      );

      setTotalItems(nextTotalItems);
      setTotalPages(nextTotalPages);

      if (
        requestedPage > nextTotalPages &&
        nextTotalPages > 0
      ) {
        setPage(nextTotalPages);
      }
    } catch (err) {
      console.error(
        "Failed to load admin users:",
        err
      );

      setError(
        err?.message ||
          "Failed to load users."
      );

      setUsers([]);
      setTotalItems(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // LOAD COMPANIES
  // --------------------------------------------------

  const loadCompanies = async () => {
    try {
      setCompaniesLoading(true);

      const response = await getAdminCompanies({
        page: 1,
        pageSize: 100,
      });

      const list =
        response?.items ??
        response?.data?.items ??
        response?.data?.data ??
        response?.data ??
        [];

      setCompanies(
        Array.isArray(list) ? list : []
      );
    } catch (err) {
      console.error(
        "Failed to load admin companies:",
        err
      );
    } finally {
      setCompaniesLoading(false);
    }
  };

  // --------------------------------------------------
  // INITIAL / FILTER LOAD
  // --------------------------------------------------

  useEffect(() => {
    loadUsers(page);
  }, [
    page,
    role,
    status,
    companyId,
  ]);

  useEffect(() => {
    loadCompanies();
  }, []);

  // --------------------------------------------------
  // RESET PAGE WHEN FILTER CHANGES
  // --------------------------------------------------

  useEffect(() => {
    setPage(1);
  }, [
    role,
    status,
    companyId,
  ]);

  // --------------------------------------------------
  // FILTER SEARCH
  // --------------------------------------------------

  const filteredUsers = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return users;
    }

    return users.filter((user) => {
      const email = String(
        user?.email || ""
      ).toLowerCase();

      const userId = String(
        user?.id || ""
      ).toLowerCase();

      const userRole = String(
        user?.role || ""
      ).toLowerCase();

      const userStatus = String(
        user?.status || ""
      ).toLowerCase();

      return (
        email.includes(query) ||
        userId.includes(query) ||
        userRole.includes(query) ||
        userStatus.includes(query)
      );
    });
  }, [users, search]);

  // --------------------------------------------------
  // OPEN USER DETAILS
  // --------------------------------------------------

  const openUserDetails = async (user) => {
    try {
      setSelectedUser(user);
      setDetailsLoading(true);
      setActionError("");
      setActionSuccess("");

      const response =
        await getAdminUser(user.id);

      const userDetails =
        response?.data ?? response;

      setSelectedUser(userDetails);

      const selectedCompany =
        userDetails?.companyId ??
        response?.companyId ??
        response?.data?.companyId ??
        "";

      setSelectedCompanyId(
        selectedCompany || ""
      );
    } catch (err) {
      console.error(
        "Failed to load user details:",
        err
      );

      setActionError(
        err?.message ||
          "Failed to load user details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // --------------------------------------------------
  // CLOSE DETAILS
  // --------------------------------------------------

  const closeUserDetails = () => {
    if (actionLoading) {
      return;
    }

    setSelectedUser(null);
    setSelectedCompanyId("");
    setActionError("");
    setActionSuccess("");
  };

  // --------------------------------------------------
  // UPDATE STATUS
  // --------------------------------------------------

  const handleStatusChange = async (
    nextStatus
  ) => {
    if (!selectedUser) {
      return;
    }

    if (selectedUser.role === "ADMIN") {
      return;
    }

    if (
      selectedUser.status ===
      "PENDING_VERIFICATION"
    ) {
      return;
    }

    try {
      setActionLoading(true);
      setActionError("");
      setActionSuccess("");

      const response =
        await updateAdminUserStatus(
          selectedUser.id,
          nextStatus
        );

      const updatedUser =
        response?.data ?? response;

      setSelectedUser((current) => ({
        ...current,
        ...(updatedUser || {}),
        status:
          updatedUser?.status ||
          nextStatus,
      }));

      setActionSuccess(
        nextStatus === "SUSPENDED"
          ? "User suspended successfully."
          : "User activated successfully."
      );

      await loadUsers(page);
    } catch (err) {
      console.error(
        "Failed to update user status:",
        err
      );

      setActionError(
        err?.message ||
          "Failed to update user status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // UPDATE COMPANY
  // --------------------------------------------------

  const handleCompanyChange = async () => {
    if (!selectedUser) {
      return;
    }

    if (selectedUser.role === "ADMIN") {
      return;
    }

    try {
      setActionLoading(true);
      setActionError("");
      setActionSuccess("");

      const nextCompanyId =
        selectedCompanyId || null;

      const response =
        await updateAdminUserCompany(
          selectedUser.id,
          nextCompanyId
        );

      const updatedUser =
        response?.data ?? response;

      setSelectedUser((current) => ({
        ...current,
        ...(updatedUser || {}),
        companyId:
          updatedUser?.companyId ??
          nextCompanyId,
      }));

      setActionSuccess(
        nextCompanyId
          ? "Company assignment updated successfully."
          : "Company assignment removed successfully."
      );

      await loadUsers(page);
    } catch (err) {
      console.error(
        "Failed to update company:",
        err
      );

      setActionError(
        err?.message ||
          "Failed to update company assignment."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // PAGINATION
  // --------------------------------------------------

  const handlePreviousPage = () => {
    if (page <= 1 || loading) {
      return;
    }

    setPage((current) => current - 1);
  };

  const handleNextPage = () => {
    if (
      page >= totalPages ||
      loading
    ) {
      return;
    }

    setPage((current) => current + 1);
  };

  // --------------------------------------------------
  // DATE FORMAT
  // --------------------------------------------------

  const formatDate = (value) => {
    if (!value) {
      return "—";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return new Intl.DateTimeFormat(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    ).format(date);
  };

  // --------------------------------------------------
  // ROLE BADGE
  // --------------------------------------------------

  const roleBadge = (value) => {
    if (value === "ADMIN") {
      return "bg-zinc-900 text-white";
    }

    if (value === "COMPANY") {
      return "bg-blue-50 text-blue-700";
    }

    return "bg-zinc-100 text-zinc-700";
  };

  // --------------------------------------------------
  // STATUS BADGE
  // --------------------------------------------------

  const statusBadge = (value) => {
    if (value === "ACTIVE") {
      return "bg-emerald-50 text-emerald-700";
    }

    if (value === "SUSPENDED") {
      return "bg-red-50 text-red-700";
    }

    if (
      value === "PENDING_VERIFICATION"
    ) {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-zinc-100 text-zinc-600";
  };

  // --------------------------------------------------
  // COMPANY NAME
  // --------------------------------------------------

  const getCompanyName = (id) => {
    if (!id) {
      return "No company";
    }

    const company = companies.find(
      (item) => item?.id === id
    );

    if (!company) {
      return id;
    }

    return (
      company.name ||
      company.companyName ||
      company.email ||
      company.id
    );
  };

  return (
    <section>
      {/* --------------------------------------------------
          HEADER
      -------------------------------------------------- */}

      <div className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">
              Administration
            </p>

            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
              Users
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Manage portal users and review
              their account status.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              loadUsers(page)
            }
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                loading
                  ? "animate-spin"
                  : ""
              }`}
            />

            Refresh
          </button>
        </div>
      </div>

      {/* --------------------------------------------------
          STATS
      -------------------------------------------------- */}

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">
              Total users
            </span>

            <Users className="h-4 w-4 text-zinc-400" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-zinc-900">
            {totalItems}
          </p>
        </div>

        <div className="border border-zinc-200 bg-white p-5">
          <span className="text-sm text-zinc-500">
            Active
          </span>

          <p className="mt-3 text-2xl font-semibold text-zinc-900">
            {
              users.filter(
                (user) =>
                  user?.status ===
                  "ACTIVE"
              ).length
            }
          </p>
        </div>

        <div className="border border-zinc-200 bg-white p-5">
          <span className="text-sm text-zinc-500">
            Administrators
          </span>

          <p className="mt-3 text-2xl font-semibold text-zinc-900">
            {
              users.filter(
                (user) =>
                  user?.role ===
                  "ADMIN"
              ).length
            }
          </p>
        </div>
      </div>

      {/* --------------------------------------------------
          USERS TABLE
      -------------------------------------------------- */}

      <div className="border border-zinc-200 bg-white">
        <div className="border-b border-zinc-200 p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Search by email, ID, role or status..."
                className="h-10 w-full border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400"
              />
            </div>

            <select
              value={role}
              onChange={(event) =>
                setRole(
                  event.target.value
                )
              }
              className="h-10 border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none focus:border-zinc-400"
            >
              <option value="">
                All roles
              </option>

              <option value="CLIENT">
                Client
              </option>

              <option value="COMPANY">
                Company
              </option>

              <option value="ADMIN">
                Admin
              </option>
            </select>

            <select
              value={status}
              onChange={(event) =>
                setStatus(
                  event.target.value
                )
              }
              className="h-10 border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none focus:border-zinc-400"
            >
              <option value="">
                All statuses
              </option>

              <option value="ACTIVE">
                Active
              </option>

              <option value="SUSPENDED">
                Suspended
              </option>

              <option value="PENDING_VERIFICATION">
                Pending verification
              </option>
            </select>

            <select
              value={companyId}
              onChange={(event) =>
                setCompanyId(
                  event.target.value
                )
              }
              disabled={companiesLoading}
              className="h-10 border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none focus:border-zinc-400 disabled:cursor-not-allowed disabled:bg-zinc-50"
            >
              <option value="">
                All companies
              </option>

              {companies.map(
                (company) => (
                  <option
                    key={company.id}
                    value={company.id}
                  >
                    {company.name ||
                      company.companyName ||
                      company.email ||
                      company.id}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {error && (
          <div className="border-b border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  User
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Role
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Status
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Company
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Created
                </th>

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-zinc-500"
                  >
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length ===
                0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-zinc-500"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map(
                  (user) => (
                    <tr
                      key={user.id}
                      className="border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium text-zinc-900">
                          {user.email ||
                            "Unknown user"}
                        </div>

                        <div className="mt-1 font-mono text-xs text-zinc-400">
                          {user.id}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 text-xs font-medium ${roleBadge(
                            user.role
                          )}`}
                        >
                          {user.role ||
                            "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 text-xs font-medium ${statusBadge(
                            user.status
                          )}`}
                        >
                          {user.status ||
                            "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-600">
                        {getCompanyName(
                          user.companyId
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-500">
                        {formatDate(
                          user.createdAt
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            openUserDetails(
                              user
                            )
                          }
                          className="inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
                        >
                          <Eye className="h-4 w-4" />

                          Details
                        </button>
                      </td>
                    </tr>
                  )
                )
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}

        <div className="flex flex-col gap-3 border-t border-zinc-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">
            Page{" "}
            <span className="font-medium text-zinc-700">
              {page}
            </span>{" "}
            of{" "}
            <span className="font-medium text-zinc-700">
              {totalPages}
            </span>
            {" · "}
            {totalItems} users
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={
                handlePreviousPage
              }
              disabled={
                page <= 1 || loading
              }
              className="inline-flex items-center gap-1 border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>

            <button
              type="button"
              onClick={
                handleNextPage
              }
              disabled={
                page >= totalPages ||
                loading
              }
              className="inline-flex items-center gap-1 border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------
          USER DETAILS MODAL
      -------------------------------------------------- */}

      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white shadow-xl">
            {/* Header */}

            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-5">
              <div>
                <div className="flex items-center gap-2">
                  <UserRound className="h-5 w-5 text-zinc-500" />

                  <h2 className="text-lg font-semibold text-zinc-900">
                    User Details
                  </h2>
                </div>

                <p className="mt-1 text-sm text-zinc-500">
                  Review and manage this
                  account.
                </p>
              </div>

              <button
                type="button"
                onClick={
                  closeUserDetails
                }
                disabled={actionLoading}
                className="p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}

            <div className="p-6">
              {detailsLoading ? (
                <div className="py-12 text-center text-sm text-zinc-500">
                  Loading user details...
                </div>
              ) : (
                <>
                  {/* Basic information */}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        Email
                      </p>

                      <p className="mt-1 break-all text-sm font-medium text-zinc-900">
                        {selectedUser.email ||
                          "—"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        User ID
                      </p>

                      <p className="mt-1 break-all font-mono text-xs text-zinc-600">
                        {selectedUser.id}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        Role
                      </p>

                      <div className="mt-1">
                        <span
                          className={`inline-flex px-2.5 py-1 text-xs font-medium ${roleBadge(
                            selectedUser.role
                          )}`}
                        >
                          {selectedUser.role ||
                            "—"}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        Status
                      </p>

                      <div className="mt-1">
                        <span
                          className={`inline-flex px-2.5 py-1 text-xs font-medium ${statusBadge(
                            selectedUser.status
                          )}`}
                        >
                          {selectedUser.status ||
                            "—"}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        Created
                      </p>

                      <p className="mt-1 text-sm text-zinc-600">
                        {formatDate(
                          selectedUser.createdAt
                        )}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        Last updated
                      </p>

                      <p className="mt-1 text-sm text-zinc-600">
                        {formatDate(
                          selectedUser.updatedAt
                        )}
                      </p>
                    </div>
                  </div>

                  {/* ADMIN warning */}

                  {selectedUser.role ===
                    "ADMIN" && (
                    <div className="mt-6 flex gap-3 border border-zinc-200 bg-zinc-50 p-4">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500" />

                      <div>
                        <p className="text-sm font-medium text-zinc-900">
                          Administrator account
                        </p>

                        <p className="mt-1 text-sm text-zinc-500">
                          Administrator accounts
                          cannot be suspended,
                          activated, or assigned
                          to a company.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* PENDING warning */}

                  {selectedUser.role !==
                    "ADMIN" &&
                    selectedUser.status ===
                      "PENDING_VERIFICATION" && (
                      <div className="mt-6 flex gap-3 border border-amber-100 bg-amber-50 p-4">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

                        <div>
                          <p className="text-sm font-medium text-amber-800">
                            Pending verification
                          </p>

                          <p className="mt-1 text-sm text-amber-700">
                            This account cannot be
                            activated or suspended
                            until email verification
                            is completed.
                          </p>
                        </div>
                      </div>
                    )}

                  {/* STATUS MANAGEMENT */}

                  {selectedUser.role !==
                    "ADMIN" &&
                    selectedUser.status !==
                      "PENDING_VERIFICATION" && (
                      <div className="mt-6 border-t border-zinc-200 pt-6">
                        <div className="mb-3 flex items-center gap-2">
                          <Power className="h-4 w-4 text-zinc-500" />

                          <h3 className="text-sm font-semibold text-zinc-900">
                            Account Status
                          </h3>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          {selectedUser.status ===
                            "ACTIVE" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(
                                  "SUSPENDED"
                                )
                              }
                              disabled={
                                actionLoading
                              }
                              className="inline-flex items-center gap-2 border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Power className="h-4 w-4" />

                              {actionLoading
                                ? "Updating..."
                                : "Suspend User"}
                            </button>
                          )}

                          {selectedUser.status ===
                            "SUSPENDED" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(
                                  "ACTIVE"
                                )
                              }
                              disabled={
                                actionLoading
                              }
                              className="inline-flex items-center gap-2 border border-emerald-200 bg-white px-4 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <CheckCircle2 className="h-4 w-4" />

                              {actionLoading
                                ? "Updating..."
                                : "Activate User"}
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                  {/* COMPANY MANAGEMENT */}

                  {selectedUser.role !==
                    "ADMIN" && (
                    <div className="mt-6 border-t border-zinc-200 pt-6">
                      <div className="mb-3 flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-zinc-500" />

                        <h3 className="text-sm font-semibold text-zinc-900">
                          Company Assignment
                        </h3>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <select
                          value={
                            selectedCompanyId
                          }
                          onChange={(event) =>
                            setSelectedCompanyId(
                              event.target
                                .value
                            )
                          }
                          disabled={
                            companiesLoading ||
                            actionLoading
                          }
                          className="h-11 min-w-0 flex-1 border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none focus:border-zinc-400 disabled:cursor-not-allowed disabled:bg-zinc-50"
                        >
                          <option value="">
                            No company
                          </option>

                          {companies.map(
                            (company) => (
                              <option
                                key={
                                  company.id
                                }
                                value={
                                  company.id
                                }
                              >
                                {company.name ||
                                  company.companyName ||
                                  company.email ||
                                  company.id}
                              </option>
                            )
                          )}
                        </select>

                        <button
                          type="button"
                          onClick={
                            handleCompanyChange
                          }
                          disabled={
                            actionLoading ||
                            companiesLoading
                          }
                          className="inline-flex h-11 items-center justify-center gap-2 border border-zinc-900 bg-zinc-900 px-5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Building2 className="h-4 w-4" />

                          {actionLoading
                            ? "Saving..."
                            : "Save Company"}
                        </button>
                      </div>

                      <p className="mt-2 text-xs text-zinc-400">
                        Current company:{" "}
                        {getCompanyName(
                          selectedUser.companyId
                        )}
                      </p>
                    </div>
                  )}

                  {/* SUCCESS */}

                  {actionSuccess && (
                    <div className="mt-6 flex items-center gap-2 border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />

                      {actionSuccess}
                    </div>
                  )}

                  {/* ERROR */}

                  {actionError && (
                    <div className="mt-6 flex items-center gap-2 border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertTriangle className="h-4 w-4 shrink-0" />

                      {actionError}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}

            <div className="flex justify-end border-t border-zinc-200 px-6 py-4">
              <button
                type="button"
                onClick={
                  closeUserDetails
                }
                disabled={actionLoading}
                className="border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminUsers;
