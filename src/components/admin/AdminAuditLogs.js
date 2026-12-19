import React, { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminAuditLogs = () => {
  const { getAdminAuditLogs } = useAuth();

  const [logs, setLogs] = useState([]);
  const [totalItems, setTotalItems] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [action, setAction] = useState("");

  const [actorUserId, setActorUserId] = useState("");
  const [targetUserId, setTargetUserId] = useState("");
  const [targetCompanyId, setTargetCompanyId] = useState("");

  const loadLogs = async () => {
    try {
      setLoading(true);
      setError("");

      if (typeof getAdminAuditLogs !== "function") {
        throw new Error(
          "getAdminAuditLogs is not available in AuthContext."
        );
      }

      const response = await getAdminAuditLogs({
        page: 1,
        pageSize: 100,
        action: action || undefined,
        actorUserId: actorUserId.trim() || undefined,
        targetUserId: targetUserId.trim() || undefined,
        targetCompanyId: targetCompanyId.trim() || undefined,
      });

      const list =
        response?.items ??
        response?.data?.items ??
        response?.data?.data ??
        response?.data ??
        [];

      setLogs(Array.isArray(list) ? list : []);

      setTotalItems(
        Number(
          response?.totalItems ??
            response?.data?.totalItems ??
            (Array.isArray(list) ? list.length : 0)
        )
      );
    } catch (err) {
      console.error("Failed to load audit logs:", err);

      setError(
        err?.message || "Failed to load audit logs."
      );

      setLogs([]);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [
    action,
    actorUserId,
    targetUserId,
    targetCompanyId,
  ]);

  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return logs;
    }

    return logs.filter((log) => {
      return (
        String(log?.action || "")
          .toLowerCase()
          .includes(query) ||
        String(log?.actorUserId || "")
          .toLowerCase()
          .includes(query) ||
        String(log?.targetUserId || "")
          .toLowerCase()
          .includes(query) ||
        String(log?.targetCompanyId || "")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [logs, search]);

  const clearFilters = () => {
    setSearch("");
    setAction("");
    setActorUserId("");
    setTargetUserId("");
    setTargetCompanyId("");
  };

  const hasFilters =
    search ||
    action ||
    actorUserId ||
    targetUserId ||
    targetCompanyId;

  const formatDate = (value) => {
    if (!value) {
      return "—";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const actionBadge = (value) => {
    const actionValue = String(value || "").toUpperCase();

    if (actionValue.includes("SUSPENDED")) {
      return "bg-red-50 text-red-700";
    }

    if (actionValue.includes("REACTIVATED")) {
      return "bg-emerald-50 text-emerald-700";
    }

    if (actionValue.includes("COMPANY")) {
      return "bg-blue-50 text-blue-700";
    }

    return "bg-zinc-100 text-zinc-700";
  };

  return (
    <section>
      {/* HEADER */}
      <div className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">
              Administration
            </p>

            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
              Audit Logs
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Review administrative actions performed in the portal.
            </p>
          </div>

          <button
            type="button"
            onClick={loadLogs}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                loading ? "animate-spin" : ""
              }`}
            />

            Refresh
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="mb-6 border border-zinc-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-zinc-100 text-zinc-700">
            <ClipboardList className="h-4 w-4" />
          </div>

          <div>
            <p className="text-sm font-medium text-zinc-900">
              Recorded actions
            </p>

            <p className="mt-0.5 text-xs text-zinc-500">
              {totalItems} log
              {totalItems === 1 ? "" : "s"} available
            </p>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="mb-6 border border-zinc-200 bg-white">
        <div className="border-b border-zinc-200 p-4">
          <div className="grid gap-3 lg:grid-cols-2">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search loaded logs..."
                className="h-10 w-full border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400"
              />
            </div>

            {/* Action */}
            <select
              value={action}
              onChange={(event) =>
                setAction(event.target.value)
              }
              className="h-10 border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none focus:border-zinc-400"
            >
              <option value="">
                All actions
              </option>

              <option value="ADMIN_USER_SUSPENDED">
                User suspended
              </option>

              <option value="ADMIN_USER_REACTIVATED">
                User reactivated
              </option>

              <option value="ADMIN_USER_COMPANY_ASSIGNED">
                Company assigned
              </option>

              <option value="ADMIN_USER_COMPANY_UNASSIGNED">
                Company unassigned
              </option>

              <option value="ADMIN_USER_COMPANY_REASSIGNED">
                Company reassigned
              </option>

              <option value="ADMIN_COMPANY_CREATED">
                Company created
              </option>
            </select>

            {/* Actor */}
            <input
              type="text"
              value={actorUserId}
              onChange={(event) =>
                setActorUserId(event.target.value)
              }
              placeholder="Actor user ID..."
              className="h-10 border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-400"
            />

            {/* Target user */}
            <input
              type="text"
              value={targetUserId}
              onChange={(event) =>
                setTargetUserId(event.target.value)
              }
              placeholder="Target user ID..."
              className="h-10 border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-400"
            />

            {/* Target company */}
            <input
              type="text"
              value={targetCompanyId}
              onChange={(event) =>
                setTargetCompanyId(event.target.value)
              }
              placeholder="Target company ID..."
              className="h-10 border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-400"
            />
          </div>

          {hasFilters && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="border border-zinc-200 bg-white">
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
                  Action
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Actor
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Target user
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Target company
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-zinc-500"
                  >
                    Loading audit logs...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-zinc-500"
                  >
                    No audit logs found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={
                      log.id ||
                      `${log.action}-${log.createdAt}`
                    }
                    className="border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                  >
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex px-2.5 py-1 text-xs font-medium ${actionBadge(
                          log.action
                        )}`}
                      >
                        {log.action || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-zinc-500">
                        {log.actorUserId || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-zinc-500">
                        {log.targetUserId || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-zinc-500">
                        {log.targetCompanyId || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-zinc-500">
                      {formatDate(
                        log.createdAt ||
                          log.timestamp ||
                          log.created_at
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminAuditLogs;