import React, { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  Eye,
  RefreshCw,
  Search,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import AdminDialogs from "./AdminDialogs";

const AdminRequests = () => {
  const { getClientRequests, getClientRequest } = useAuth();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);

  const getRequestList = (response) => {
    return (
      response?.data?.items ??
      response?.data?.data ??
      response?.items ??
      response?.data ??
      []
    );
  };

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getClientRequests({
        page: 1,
        pageSize: 100,
      });

      const list = getRequestList(response);

      setRequests(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Failed to load client requests:", err);

      setError(
        err?.message || "Failed to load client requests."
      );

      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
    // Load once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return requests;
    }

    return requests.filter((request) => {
      const clientEmail =
        request?.client?.email ||
        request?.clientUser?.email ||
        request?.user?.email ||
        request?.email ||
        "";

      const description =
        request?.description || "";

      const id = request?.id || "";

      const status =
        request?.status || "";

      return (
        String(clientEmail)
          .toLowerCase()
          .includes(query) ||
        String(description)
          .toLowerCase()
          .includes(query) ||
        String(id)
          .toLowerCase()
          .includes(query) ||
        String(status)
          .toLowerCase()
          .includes(query)
      );
    });
  }, [requests, search]);

  const openRequest = async (request) => {
    try {
      setLoadingDetails(true);
      setError("");

      if (!request?.id) {
        setSelectedRequest(request);
        return;
      }

      const response = await getClientRequest(
        request.id
      );

      const details =
        response?.data ??
        response;

      setSelectedRequest(details || request);
    } catch (err) {
      console.error(
        "Failed to load request details:",
        err
      );

      setSelectedRequest(request);

      setError(
        err?.message ||
          "Could not load the full request details."
      );
    } finally {
      setLoadingDetails(false);
    }
  };

  const formatDate = (value) => {
    if (!value) return "—";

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

  const getClientEmail = (request) => {
    return (
      request?.client?.email ||
      request?.clientUser?.email ||
      request?.user?.email ||
      request?.email ||
      "Unknown client"
    );
  };

  const getDocumentName = (request) => {
    return (
      request?.document?.name ||
      request?.document?.fileName ||
      request?.document?.originalName ||
      request?.document?.filename ||
      null
    );
  };

  return (
    <section>
      <div className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">
              Administration
            </p>

            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
              Client Requests
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Review requests submitted by portal clients.
            </p>
          </div>

          <button
            type="button"
            onClick={loadRequests}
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

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="border border-zinc-200 bg-white p-5">
          <div className="text-sm text-zinc-500">
            Total requests
          </div>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-2xl font-semibold text-zinc-900">
              {requests.length}
            </p>

            <ClipboardList className="h-5 w-5 text-zinc-400" />
          </div>
        </div>

        <div className="border border-zinc-200 bg-white p-5">
          <div className="text-sm text-zinc-500">
            Requests with documents
          </div>

          <p className="mt-3 text-2xl font-semibold text-zinc-900">
            {
              requests.filter(
                (request) =>
                  Boolean(getDocumentName(request))
              ).length
            }
          </p>
        </div>
      </div>

      <div className="border border-zinc-200 bg-white">
        <div className="border-b border-zinc-200 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search by client, description, ID or status..."
              className="h-10 w-full border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400"
            />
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
                  Client
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Request
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Document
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
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-zinc-500"
                  >
                    Loading requests...
                  </td>
                </tr>
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-zinc-500"
                  >
                    No client requests found.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((request) => {
                  const clientEmail =
                    getClientEmail(request);

                  const documentName =
                    getDocumentName(request);

                  return (
                    <tr
                      key={request.id}
                      className="border-b border-zinc-100 last:border-b-0"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium text-zinc-900">
                          {clientEmail}
                        </div>

                        <div className="mt-1 font-mono text-xs text-zinc-400">
                          {request.id || "—"}
                        </div>
                      </td>

                      <td className="max-w-[420px] px-5 py-4">
                        <p className="line-clamp-2 text-sm leading-6 text-zinc-600">
                          {request.description ||
                            "No description provided."}
                        </p>

                        {request.status && (
                          <span className="mt-2 inline-flex bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600">
                            {request.status}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-600">
                        {documentName || "—"}
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-500">
                        {formatDate(
                          request.createdAt
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            openRequest(request)
                          }
                          disabled={loadingDetails}
                          className="inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminDialogs
        request={selectedRequest}
        onClose={() =>
          setSelectedRequest(null)
        }
      />
    </section>
  );
};

export default AdminRequests;