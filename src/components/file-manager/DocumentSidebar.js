import React, { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";

// --------------------------------------------------
// TAX CASE STATUS
// --------------------------------------------------

const getYearStatus = (status) => {
  const value = String(status || "").toUpperCase();

  if (
    ["FILED", "SUBMITTED", "COMPLETED", "APPROVED"].includes(value)
  ) {
    return {
      label: "Successfully filed",
      color: "bg-emerald-500",
    };
  }

  if (
    ["DOCUMENTS_MISSING", "REJECTED"].includes(value)
  ) {
    return {
      label: "Documents missing",
      color: "bg-red-500",
    };
  }

  if (
    ["IN_PROGRESS", "DETAILS", "DOCUMENTS", "REVIEW"].includes(value)
  ) {
    return {
      label: "In progress",
      color: "bg-amber-500",
    };
  }

  return {
    label: "Not started",
    color: "bg-zinc-400",
  };
};

// --------------------------------------------------
// DOCUMENT SIDEBAR
// --------------------------------------------------

const DocumentSidebar = ({
  taxCases = [],
  selectedTaxCaseId,
  isDark,
  mobile = false,
  onCloseMobile,
  onSelectTaxCase,
  onCreateTaxCase,
  canCreateTaxCase = true,
}) => {
  const [addingYear, setAddingYear] = useState(false);
  const [year, setYear] = useState(
    String(new Date().getFullYear())
  );
  const [submitting, setSubmitting] = useState(false);
  const [createError, setCreateError] = useState("");

  // --------------------------------------------------
  // CREATE TAX YEAR
  // --------------------------------------------------

  const handleCreate = async (event) => {
    event.preventDefault();
    setCreateError("");

    const parsedYear = Number(year);

    if (
      !Number.isInteger(parsedYear) ||
      parsedYear < 1900 ||
      parsedYear > 9998
    ) {
      setCreateError("Please enter a valid tax year.");
      return;
    }

    setSubmitting(true);

    try {
      const created = await onCreateTaxCase?.(parsedYear);

      if (created) {
        setAddingYear(false);
        setYear(String(new Date().getFullYear()));
      }
    } finally {
      setSubmitting(false);
    }
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <aside
      className={`flex min-h-screen w-full flex-col border-r ${
        isDark
          ? "border-zinc-800 bg-[#101114] text-white"
          : "border-[#e5e2df] bg-white text-[#202124]"
      }`}
    >
      {/* SIDEBAR HEADER */}
      <div
        className={`flex items-center justify-between border-b px-4 py-4 ${
          isDark
            ? "border-zinc-800"
            : "border-[#ebe8e5]"
        }`}
      >
        <span
          className={`text-xs font-bold uppercase tracking-[0.13em] ${
            isDark ? "text-zinc-500" : "text-zinc-500"
          }`}
        >
          My tax cases
        </span>

        <div className="flex items-center gap-1">
          {canCreateTaxCase && (
            <button
              type="button"
              onClick={() => {
                setAddingYear((value) => !value);
                setCreateError("");
              }}
              title="New tax year"
              aria-label="Create new tax year"
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                isDark
                  ? "text-zinc-400 hover:bg-white/10 hover:text-white"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              }`}
            >
              <FiPlus className="h-4 w-4" />
            </button>
          )}

          {mobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                isDark
                  ? "text-zinc-400 hover:bg-white/10"
                  : "text-zinc-500 hover:bg-zinc-100"
              }`}
            >
              <FiX className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* CREATE TAX YEAR FORM */}
      {addingYear && canCreateTaxCase && (
        <form
          onSubmit={handleCreate}
          className={`space-y-3 border-b p-4 ${
            isDark
              ? "border-zinc-800"
              : "border-zinc-200"
          }`}
        >
          <label
            htmlFor="new-tax-year"
            className={`block text-sm font-medium ${
              isDark ? "text-zinc-300" : "text-zinc-600"
            }`}
          >
            Tax year
          </label>

          <input
            id="new-tax-year"
            type="number"
            min="1900"
            max="9998"
            required
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2 ${
              isDark
                ? "border-zinc-700 bg-[#18191d] text-white focus:ring-white/10"
                : "border-zinc-200 bg-white text-zinc-900 focus:ring-zinc-200"
            }`}
          />

          {createError && (
            <p className="text-xs text-red-500">
              {createError}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-red-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {submitting ? "Creating..." : "Create"}
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => setAddingYear(false)}
              className={`rounded-lg px-3 py-2.5 text-sm ${
                isDark
                  ? "bg-white/10 text-zinc-300"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* TAX YEARS */}
      <div className="flex-1 px-3 py-4">
        {taxCases.length === 0 ? (
          <p
            className={`px-2 py-5 text-sm leading-6 ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            No tax cases yet. Create a tax year to get started.
          </p>
        ) : (
          <div className="space-y-2">
            {taxCases.map((taxCase) => {
              const selected =
                taxCase.id === selectedTaxCaseId;

              const status = getYearStatus(taxCase.status);

              return (
                <button
                  key={taxCase.id}
                  type="button"
                  onClick={() => onSelectTaxCase?.(taxCase)}
                  className={`relative w-full rounded-xl border-l-[3px] px-3 py-4 text-left transition ${
                    selected
                      ? isDark
                        ? "border-red-500 bg-white/[0.055]"
                        : "border-red-500 bg-[#f8f5f2]"
                      : `border-transparent ${
                          isDark
                            ? "hover:bg-white/[0.035]"
                            : "hover:bg-zinc-50"
                        }`
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-sm font-bold ${
                        isDark
                          ? "text-zinc-100"
                          : "text-zinc-900"
                      }`}
                    >
                      Tax year {taxCase.taxYear}
                    </span>

                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${status.color}`}
                      title={status.label}
                    />
                  </div>

                  <p
                    className={`mt-1.5 text-xs leading-5 ${
                      isDark
                        ? "text-zinc-500"
                        : "text-zinc-500"
                    }`}
                  >
                    {status.label}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* SIDEBAR FOOTER */}
      <div
        className={`border-t px-4 py-4 ${
          isDark
            ? "border-zinc-800"
            : "border-[#ebe8e5]"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
              isDark
                ? "bg-white text-zinc-900"
                : "bg-[#202124] text-white"
            }`}
          >
            JV
          </span>

          <div className="min-w-0">
            <p
              className={`truncate text-sm font-semibold ${
                isDark
                  ? "text-zinc-300"
                  : "text-zinc-700"
              }`}
            >
              JV Treuhand Team
            </p>

            <p
              className={`mt-0.5 text-xs ${
                isDark
                  ? "text-zinc-500"
                  : "text-zinc-400"
              }`}
            >
              Private Tax Portal
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DocumentSidebar;