import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Description,
} from "@headlessui/react";
import {
  AlertCircle,
  Check,
  FileText,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const MIN_LENGTH = 1;
const MAX_LENGTH = 4000;

const ClientRequestDialog = ({
  open,
  mode,
  request,
  document,
  onClose,
  onSubmit,
}) => {
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isCreate = mode === "create";
  const isDocumentRequest = isCreate && Boolean(document);

  // --------------------------------------------------
  // RESET WHEN DIALOG CHANGES
  // --------------------------------------------------
  useEffect(() => {
    if (!open) {
      setDescription("");
      setSubmitting(false);
      setError("");
      return;
    }

    if (mode === "create") {
      setDescription("");
      setError("");
      return;
    }

    if (mode === "view" && request) {
      setDescription(request.description || "");
      setError("");
    }
  }, [open, mode, request, document]);

  // --------------------------------------------------
  // SUBMIT
  // --------------------------------------------------
  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedDescription = description.trim();

    if (trimmedDescription.length < MIN_LENGTH) {
      setError("Please enter a request.");
      return;
    }

    if (trimmedDescription.length > MAX_LENGTH) {
      setError(
        `Your request cannot exceed ${MAX_LENGTH} characters.`
      );
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await onSubmit(trimmedDescription);
    } catch (err) {
      setError(
        err?.message || "Failed to send your request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!submitting) {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      className="relative z-50"
    >
      {/* --------------------------------------------------
          OVERLAY
      -------------------------------------------------- */}
      <div
        className="fixed inset-0 bg-gray-950/50 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* --------------------------------------------------
          CONTAINER
      -------------------------------------------------- */}
      <div className="fixed inset-0 overflow-y-auto p-4 sm:p-6">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel className="w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
            {/* --------------------------------------------------
                HEADER
            -------------------------------------------------- */}
            <div className="flex items-start justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800 sm:px-6">
              <div className="min-w-0 pr-4">
                <DialogTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  {isCreate
                    ? isDocumentRequest
                      ? "Request clarification"
                      : "New client request"
                    : "Client request"}
                </DialogTitle>

                <Description className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {isCreate
                    ? isDocumentRequest
                      ? "Tell us what you need clarified about this document."
                      : "Write your request below and send it to your company."
                    : "View the request you previously submitted."}
                </Description>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={submitting}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* --------------------------------------------------
                CONTENT
            -------------------------------------------------- */}
            <div className="px-5 py-5 sm:px-6 sm:py-6">
              {isCreate ? (
                <form onSubmit={handleSubmit}>
                  {/* --------------------------------------------------
                      DOCUMENT INFO
                  -------------------------------------------------- */}
                  {isDocumentRequest && (
                    <div className="mb-5 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-950">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                          <FileText size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
                            Document
                          </p>

                          <p
                            className="mt-1 break-words text-sm font-medium text-gray-900 dark:text-white"
                            title={document?.originalName || ""}
                          >
                            {document?.originalName ||
                              "Selected document"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --------------------------------------------------
                      REQUEST
                  -------------------------------------------------- */}
                  <label
                    htmlFor="client-request-description"
                    className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Request
                  </label>

                  <textarea
                    id="client-request-description"
                    value={description}
                    onChange={(event) =>
                      setDescription(
                        event.target.value.slice(
                          0,
                          MAX_LENGTH
                        )
                      )
                    }
                    placeholder="Describe what you need..."
                    rows={8}
                    disabled={submitting}
                    className="block w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-6 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-800 dark:bg-gray-950 dark:text-white dark:placeholder:text-gray-600 dark:focus:border-blue-500 dark:focus:bg-gray-900"
                  />

                  <div className="mt-2 flex items-center justify-between gap-4">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Maximum{" "}
                      {MAX_LENGTH.toLocaleString()}{" "}
                      characters.
                    </p>

                    <p
                      className={`text-xs ${
                        description.length >= MAX_LENGTH
                          ? "text-red-500"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {description.length.toLocaleString()}{" "}
                      / {MAX_LENGTH.toLocaleString()}
                    </p>
                  </div>

                  {/* --------------------------------------------------
                      ERROR
                  -------------------------------------------------- */}
                  {error && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
                      <AlertCircle
                        size={17}
                        className="mt-0.5 shrink-0"
                      />

                      <span>{error}</span>
                    </div>
                  )}

                  {/* --------------------------------------------------
                      ACTIONS
                  -------------------------------------------------- */}
                  <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={submitting}
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={
                        submitting || !description.trim()
                      }
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2
                            size={16}
                            className="animate-spin"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send request
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  {/* --------------------------------------------------
                      VIEW MODE
                  -------------------------------------------------- */}
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-950 sm:p-5">
                    {request?.document && (
                      <div className="mb-4 flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                          <FileText size={17} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
                            Document
                          </p>

                          <p
                            className="mt-1 break-words text-sm font-medium text-gray-900 dark:text-white"
                            title={
                              request.document.originalName ||
                              ""
                            }
                          >
                            {request.document.originalName ||
                              "Unknown document"}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
                          Submitted
                        </p>

                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                          {request?.createdAt
                            ? new Intl.DateTimeFormat(
                                "en-GB",
                                {
                                  day: "2-digit",
                                  month: "long",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              ).format(
                                new Date(
                                  request.createdAt
                                )
                              )
                            : "Unknown date"}
                        </p>
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400">
                        <Check size={17} />
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4 dark:border-gray-800">
                      <p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-700 dark:text-gray-300">
                        {request?.description ||
                          "No description available."}
                      </p>
                    </div>
                  </div>

                  {/* --------------------------------------------------
                      ERROR
                  -------------------------------------------------- */}
                  {error && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
                      <AlertCircle
                        size={17}
                        className="mt-0.5 shrink-0"
                      />

                      <span>{error}</span>
                    </div>
                  )}

                  {/* --------------------------------------------------
                      CLOSE
                  -------------------------------------------------- */}
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default ClientRequestDialog;