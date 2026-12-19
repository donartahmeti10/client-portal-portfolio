import React from "react";
import { X, FileText, User, Calendar, Hash } from "lucide-react";

const AdminDialogs = ({ request, onClose }) => {
  if (!request) {
    return null;
  }

  const clientEmail =
    request?.client?.email ||
    request?.clientUser?.email ||
    request?.user?.email ||
    request?.email ||
    "Unknown client";

  const documentName =
    request?.document?.name ||
    request?.document?.fileName ||
    request?.document?.originalName ||
    request?.document?.filename ||
    null;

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div
        role="dialog"
        aria-modal="true"
        className="max-h-[90vh] w-full max-w-2xl overflow-hidden border border-zinc-200 bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              Client request
            </p>

            <h2 className="mt-1 text-lg font-semibold text-zinc-900">
              Request details
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center text-zinc-400 transition hover:bg-zinc-50 hover:text-zinc-900"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(90vh-73px)] overflow-y-auto px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-zinc-200 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                <User className="h-4 w-4" />
                Client
              </div>

              <p className="mt-2 break-all text-sm font-medium text-zinc-900">
                {clientEmail}
              </p>
            </div>

            <div className="border border-zinc-200 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                <Calendar className="h-4 w-4" />
                Created
              </div>

              <p className="mt-2 text-sm font-medium text-zinc-900">
                {formatDate(request.createdAt)}
              </p>
            </div>

            <div className="border border-zinc-200 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                <Hash className="h-4 w-4" />
                Request ID
              </div>

              <p className="mt-2 break-all font-mono text-xs text-zinc-700">
                {request.id || "—"}
              </p>
            </div>

            <div className="border border-zinc-200 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                <FileText className="h-4 w-4" />
                Document
              </div>

              <p className="mt-2 break-all text-sm font-medium text-zinc-900">
                {documentName || "No document attached"}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Request
            </div>

            <div className="border border-zinc-200 bg-zinc-50 px-4 py-4">
              <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-700">
                {request.description || "No description provided."}
              </p>
            </div>
          </div>

          {request.status && (
            <div className="mt-6">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Status
              </div>

              <span className="inline-flex bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
                {request.status}
              </span>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDialogs;