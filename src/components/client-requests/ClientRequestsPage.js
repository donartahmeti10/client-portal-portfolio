import { useCallback, useEffect, useState } from "react";
import { Plus, RefreshCw, MessageSquareText } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import ClientRequestList from "./ClientRequestList";
import ClientRequestDialog from "./ClientRequestDialog";

const PAGE_SIZE = 10;

const ClientRequestsPage = () => {
  const {
    getClientRequests,
    getClientRequest,
    createClientRequest,
  } = useAuth();

  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] =
    useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] =
    useState(1);
  const [totalItems, setTotalItems] =
    useState(0);

  const [loading, setLoading] =
    useState(true);
  const [refreshing, setRefreshing] =
    useState(false);

  const [dialogOpen, setDialogOpen] =
    useState(false);
  const [dialogMode, setDialogMode] =
    useState("create");

  const [error, setError] =
    useState("");
  const [successMessage, setSuccessMessage] =
    useState("");

  // --------------------------------------------------
  // LOAD REQUESTS
  // --------------------------------------------------
  const loadRequests = useCallback(
    async (requestedPage = page, options = {}) => {
      const {
        silent = false,
      } = options;

      try {
        if (silent) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data =
          await getClientRequests({
            page: requestedPage,
            pageSize: PAGE_SIZE,
          });

        setRequests(
          Array.isArray(data?.items)
            ? data.items
            : []
        );

        setPage(
          Number(data?.page) || requestedPage
        );

        setTotalPages(
          Math.max(
            1,
            Number(data?.totalPages) || 1
          )
        );

        setTotalItems(
          Number(data?.totalItems) || 0
        );
      } catch (err) {
        setError(
          err?.message ||
            "Failed to load client requests."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [getClientRequests, page]
  );

  // --------------------------------------------------
  // INITIAL LOAD
  // --------------------------------------------------
  useEffect(() => {
    loadRequests(1);
  }, [loadRequests]);

  // --------------------------------------------------
  // OPEN CREATE DIALOG
  // --------------------------------------------------
  const handleCreate = () => {
    setSelectedRequest(null);
    setDialogMode("create");
    setDialogOpen(true);
    setError("");
    setSuccessMessage("");
  };

  // --------------------------------------------------
  // OPEN VIEW DIALOG
  // --------------------------------------------------
  const handleView = async (request) => {
    try {
      setError("");
      setSuccessMessage("");

      // Show available list data immediately.
      setSelectedRequest(request);
      setDialogMode("view");
      setDialogOpen(true);

      // Then get the complete request from backend.
      if (request?.id) {
        const fullRequest =
          await getClientRequest(
            request.id
          );

        setSelectedRequest(
          fullRequest
        );
      }
    } catch (err) {
      setDialogOpen(false);

      setError(
        err?.message ||
          "Failed to load client request."
      );
    }
  };

  // --------------------------------------------------
  // SUBMIT NEW REQUEST
  // --------------------------------------------------
  const handleSubmit = async (
    description
  ) => {
    try {
      setError("");
      setSuccessMessage("");

      await createClientRequest(
        description
      );

      setDialogOpen(false);
      setDialogMode("create");
      setSelectedRequest(null);

      setSuccessMessage(
        "Your request has been sent successfully."
      );

      // Return to first page so the newest
      // request is immediately visible.
      await loadRequests(1, {
        silent: true,
      });

      setPage(1);
    } catch (err) {
      throw new Error(
        err?.message ||
          "Failed to send your request."
      );
    }
  };

  // --------------------------------------------------
  // CLOSE DIALOG
  // --------------------------------------------------
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedRequest(null);
    setDialogMode("create");
  };

  // --------------------------------------------------
  // CHANGE PAGE
  // --------------------------------------------------
  const handlePageChange = (
    nextPage
  ) => {
    if (
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage === page
    ) {
      return;
    }

    loadRequests(nextPage);
  };

  // --------------------------------------------------
  // REFRESH
  // --------------------------------------------------
  const handleRefresh = () => {
    loadRequests(page, {
      silent: true,
    });
  };

  return (
    <div className="min-h-full bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* --------------------------------------------------
            HEADER
        -------------------------------------------------- */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <MessageSquareText
                  size={21}
                />
              </div>

              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
                  Client Requests
                </h1>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Send and review your requests.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={
                refreshing ||
                loading
              }
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <RefreshCw
                size={16}
                className={
                  refreshing
                    ? "animate-spin"
                    : ""
                }
              />
              <span className="hidden sm:inline">
                Refresh
              </span>
            </button>

            <button
              type="button"
              onClick={handleCreate}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
            >
              <Plus size={17} />
              New request
            </button>
          </div>
        </div>

        {/* --------------------------------------------------
            SUCCESS MESSAGE
        -------------------------------------------------- */}
        {successMessage && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900/50 dark:bg-green-950/30 dark:text-green-400">
            {successMessage}
          </div>
        )}

        {/* --------------------------------------------------
            ERROR MESSAGE
        -------------------------------------------------- */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
            {error}
          </div>
        )}

        {/* --------------------------------------------------
            SUMMARY
        -------------------------------------------------- */}
        <div className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          {totalItems === 0
            ? "No requests yet."
            : `${totalItems} ${
                totalItems === 1
                  ? "request"
                  : "requests"
              }`}
        </div>

        {/* --------------------------------------------------
            REQUEST LIST
        -------------------------------------------------- */}
        <ClientRequestList
          requests={requests}
          loading={loading}
          onView={handleView}
        />

        {/* --------------------------------------------------
            PAGINATION
        -------------------------------------------------- */}
        {!loading &&
          totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handlePageChange(
                    page - 1
                  )
                }
                disabled={page <= 1}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Previous
              </button>

              <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
                Page {page} of{" "}
                {totalPages}
              </div>

              <button
                type="button"
                onClick={() =>
                  handlePageChange(
                    page + 1
                  )
                }
                disabled={
                  page >= totalPages
                }
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Next
              </button>
            </div>
          )}
      </div>

      {/* --------------------------------------------------
          CREATE / VIEW DIALOG
      -------------------------------------------------- */}
      <ClientRequestDialog
        open={dialogOpen}
        mode={dialogMode}
        request={selectedRequest}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ClientRequestsPage;