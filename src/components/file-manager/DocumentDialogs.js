import React, {
  useEffect,
  useState,
} from "react";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Description,
} from "@headlessui/react";

import {
  FiAlertTriangle,
  FiFile,
  FiFileText,
  FiImage,
  FiLoader,
  FiX,
} from "react-icons/fi";

const DocumentDialogs = ({
  dialog,
  isDark,
  onClose,
  onCreateFolder,
  onRenameFolder,
  onDeleteFolder,
}) => {
  const [name, setName] =
    useState("");

  const [year, setYear] =
    useState("");

  const [submitting, setSubmitting] =
    useState(false);

  // --------------------------------------------------
  // INITIALIZE DIALOG
  // --------------------------------------------------

  useEffect(() => {
    if (!dialog) {
      setName("");
      setYear("");
      setSubmitting(false);
      return;
    }

    if (
      dialog.type === "rename"
    ) {
      setName(
        dialog.folder?.name ||
          ""
      );
      setYear("");
    } else if (
      dialog.type === "create"
    ) {
      setName("");

      setYear(
        dialog.year !== null &&
          dialog.year !==
            undefined
          ? String(
              dialog.year
            )
          : ""
      );
    } else {
      setName("");
      setYear("");
    }

    setSubmitting(false);
  }, [dialog]);

  // --------------------------------------------------
  // NOTHING OPEN
  // --------------------------------------------------

  if (!dialog) {
    return null;
  }

  // ==================================================
  // CREATE FOLDER / SUBFOLDER
  // ==================================================

  if (
    dialog.type ===
    "create"
  ) {
    const isSubfolder =
      dialog.mode ===
      "subfolder";

    const handleCreate =
      async (event) => {
        event.preventDefault();

        const trimmedName =
          name.trim();

        const finalYear =
          Number(year);

        if (!trimmedName) {
          return;
        }

        if (
          !Number.isInteger(
            finalYear
          ) ||
          finalYear < 1900 ||
          finalYear > 9999
        ) {
          return;
        }

        setSubmitting(true);

        try {
          await onCreateFolder(
            {
              name:
                trimmedName,
              year:
                finalYear,
              parentId:
                isSubfolder
                  ? dialog.parentId
                  : null,
            }
          );
        } finally {
          setSubmitting(false);
        }
      };

    return (
      <Dialog
        open={true}
        onClose={() => {
          if (!submitting) {
            onClose();
          }
        }}
        className="relative z-[200]"
      >
        {/* BACKDROP */}
        <div
          className="fixed inset-0 bg-black/45"
          aria-hidden="true"
        />

        {/* MODAL */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-zinc-800 bg-[#111318]"
                : "border-zinc-200 bg-white"
            }`}
          >
            {/* HEADER */}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <DialogTitle
                  className={`text-xl font-semibold ${
                    isDark
                      ? "text-white"
                      : "text-[#111827]"
                  }`}
                >
                  {isSubfolder
                    ? "Create subfolder"
                    : "Create folder"}
                </DialogTitle>

                <Description
                  className={`mt-2 text-sm leading-6 ${
                    isDark
                      ? "text-zinc-400"
                      : "text-[#6b7280]"
                  }`}
                >
                  {isSubfolder
                    ? `Create a new subfolder inside "${dialog.parentName}".`
                    : dialog.year
                    ? `Create a new folder for tax year ${dialog.year}.`
                    : "Create a new folder and assign it to a tax year."}
                </Description>
              </div>

              <button
                type="button"
                onClick={
                  onClose
                }
                disabled={
                  submitting
                }
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                  isDark
                    ? "text-zinc-400 hover:bg-[#1a1f29] hover:text-white"
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-[#111827]"
                }`}
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* FORM */}
            <form
              onSubmit={
                handleCreate
              }
              className="mt-6"
            >
              {/* NAME */}
              <label
                className={`mb-2 block text-sm font-medium ${
                  isDark
                    ? "text-zinc-300"
                    : "text-zinc-700"
                }`}
              >
                Folder name
              </label>

              <input
                autoFocus
                type="text"
                value={name}
                onChange={(
                  event
                ) =>
                  setName(
                    event.target
                      .value
                  )
                }
                placeholder={
                  isSubfolder
                    ? "Enter subfolder name"
                    : "e.g. Einnahmen, Ausgaben, Löhne"
                }
                disabled={
                  submitting
                }
                className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
                  isDark
                    ? "border-zinc-700 bg-[#161922] text-white placeholder:text-zinc-600 focus:border-zinc-500"
                    : "border-zinc-300 bg-white text-[#111827] placeholder:text-zinc-400 focus:border-zinc-500"
                }`}
              />

              {/* YEAR */}
              <label
                className={`mb-2 mt-5 block text-sm font-medium ${
                  isDark
                    ? "text-zinc-300"
                    : "text-zinc-700"
                }`}
              >
                Year
              </label>

              <input
                type="number"
                min="1900"
                max="9999"
                value={year}
                onChange={(
                  event
                ) =>
                  setYear(
                    event.target
                      .value
                  )
                }
                placeholder="2025"
                disabled={
                  submitting ||
                  isSubfolder
                }
                className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
                  isSubfolder
                    ? isDark
                      ? "cursor-not-allowed border-zinc-800 bg-[#111318] text-zinc-500"
                      : "cursor-not-allowed border-zinc-200 bg-zinc-50 text-zinc-400"
                    : isDark
                    ? "border-zinc-700 bg-[#161922] text-white placeholder:text-zinc-600 focus:border-zinc-500"
                    : "border-zinc-300 bg-white text-[#111827] placeholder:text-zinc-400 focus:border-zinc-500"
                }`}
              />

              {isSubfolder && (
                <div
                  className={`mt-2 text-xs ${
                    isDark
                      ? "text-zinc-500"
                      : "text-zinc-400"
                  }`}
                >
                  The subfolder automatically
                  uses the parent folder's
                  year.
                </div>
              )}

              {/* BUTTONS */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={
                    onClose
                  }
                  disabled={
                    submitting
                  }
                  className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                    isDark
                      ? "border-zinc-700 bg-[#161922] text-white hover:bg-[#1d2430]"
                      : "border-zinc-300 bg-white text-[#111827] hover:bg-zinc-50"
                  }`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    submitting ||
                    !name.trim() ||
                    !year
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDark
                      ? "bg-white text-[#111827] hover:bg-zinc-200"
                      : "bg-[#111827] text-white hover:bg-[#1f2937]"
                  }`}
                >
                  {submitting && (
                    <FiLoader className="h-4 w-4 animate-spin" />
                  )}

                  {submitting
                    ? "Creating..."
                    : isSubfolder
                    ? "Create subfolder"
                    : "Create folder"}
                </button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
    );
  }

  // ==================================================
  // RENAME
  // ==================================================

  if (
    dialog.type ===
    "rename"
  ) {
    const handleRename =
      async (event) => {
        event.preventDefault();

        const trimmedName =
          name.trim();

        if (!trimmedName) {
          return;
        }

        setSubmitting(true);

        try {
          await onRenameFolder(
            {
              id:
                dialog.folder?.id,
              name:
                trimmedName,
            }
          );
        } finally {
          setSubmitting(false);
        }
      };

    return (
      <Dialog
        open={true}
        onClose={() => {
          if (!submitting) {
            onClose();
          }
        }}
        className="relative z-[200]"
      >
        <div
          className="fixed inset-0 bg-black/45"
          aria-hidden="true"
        />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-zinc-800 bg-[#111318]"
                : "border-zinc-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle
                  className={`text-xl font-semibold ${
                    isDark
                      ? "text-white"
                      : "text-[#111827]"
                  }`}
                >
                  Rename folder
                </DialogTitle>

                <Description
                  className={`mt-2 text-sm leading-6 ${
                    isDark
                      ? "text-zinc-400"
                      : "text-[#6b7280]"
                  }`}
                >
                  Change the name of
                  this folder.
                </Description>
              </div>

              <button
                type="button"
                onClick={
                  onClose
                }
                disabled={
                  submitting
                }
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  isDark
                    ? "text-zinc-400 hover:bg-[#1a1f29] hover:text-white"
                    : "text-zinc-500 hover:bg-zinc-100"
                }`}
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={
                handleRename
              }
              className="mt-6"
            >
              <label
                className={`mb-2 block text-sm font-medium ${
                  isDark
                    ? "text-zinc-300"
                    : "text-zinc-700"
                }`}
              >
                Folder name
              </label>

              <input
                autoFocus
                type="text"
                value={name}
                onChange={(
                  event
                ) =>
                  setName(
                    event.target
                      .value
                  )
                }
                disabled={
                  submitting
                }
                className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
                  isDark
                    ? "border-zinc-700 bg-[#161922] text-white focus:border-zinc-500"
                    : "border-zinc-300 bg-white text-[#111827] focus:border-zinc-500"
                }`}
              />

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={
                    onClose
                  }
                  disabled={
                    submitting
                  }
                  className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
                    isDark
                      ? "border-zinc-700 bg-[#161922] text-white hover:bg-[#1d2430]"
                      : "border-zinc-300 bg-white text-[#111827] hover:bg-zinc-50"
                  }`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    submitting ||
                    !name.trim()
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDark
                      ? "bg-white text-[#111827]"
                      : "bg-[#111827] text-white"
                  }`}
                >
                  {submitting && (
                    <FiLoader className="h-4 w-4 animate-spin" />
                  )}

                  {submitting
                    ? "Saving..."
                    : "Save changes"}
                </button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
    );
  }

  // ==================================================
  // DELETE
  // ==================================================

  if (
    dialog.type ===
    "delete"
  ) {
    const handleDelete =
      async () => {
        setSubmitting(true);

        try {
          await onDeleteFolder(
            {
              id:
                dialog.folder?.id,
            }
          );
        } finally {
          setSubmitting(false);
        }
      };

    return (
      <Dialog
        open={true}
        onClose={() => {
          if (!submitting) {
            onClose();
          }
        }}
        className="relative z-[200]"
      >
        <div
          className="fixed inset-0 bg-black/45"
          aria-hidden="true"
        />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-zinc-800 bg-[#111318]"
                : "border-zinc-200 bg-white"
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? "bg-red-950/25 text-red-300"
                    : "bg-red-50 text-red-600"
                }`}
              >
                <FiAlertTriangle className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <DialogTitle
                  className={`text-xl font-semibold ${
                    isDark
                      ? "text-white"
                      : "text-[#111827]"
                  }`}
                >
                  Delete folder?
                </DialogTitle>

                <Description
                  className={`mt-2 text-sm leading-6 ${
                    isDark
                      ? "text-zinc-400"
                      : "text-[#6b7280]"
                  }`}
                >
                  You are about to delete{" "}
                  <span className="font-semibold">
                    "
                    {
                      dialog
                        .folder
                        ?.name
                    }
                    "
                  </span>
                  .
                </Description>
              </div>
            </div>

            <div
              className={`mt-6 rounded-xl border px-4 py-3 text-sm leading-6 ${
                isDark
                  ? "border-zinc-800 bg-[#161922] text-zinc-400"
                  : "border-zinc-200 bg-[#fafafa] text-zinc-600"
              }`}
            >
              The backend only allows a
              folder to be deleted when it
              has no documents and no
              subfolders.
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={
                  onClose
                }
                disabled={
                  submitting
                }
                className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
                  isDark
                    ? "border-zinc-700 bg-[#161922] text-white hover:bg-[#1d2430]"
                    : "border-zinc-300 bg-white text-[#111827] hover:bg-zinc-50"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={
                  handleDelete
                }
                disabled={
                  submitting
                }
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting && (
                  <FiLoader className="h-4 w-4 animate-spin" />
                )}

                {submitting
                  ? "Deleting..."
                  : "Delete folder"}
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    );
  }

  // ==================================================
  // PREVIEW
  // ==================================================

  if (
    dialog.type ===
    "preview"
  ) {
    const file =
      dialog.file;

    const isPdf =
      file?.type ===
      "pdf";

    const isImage =
      file?.type ===
      "img";

    return (
      <Dialog
        open={true}
        onClose={
          onClose
        }
        className="relative z-[200]"
      >
        <div
          className="fixed inset-0 bg-black/60"
          aria-hidden="true"
        />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel
            className={`flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
              isDark
                ? "border-zinc-800 bg-[#111318]"
                : "border-zinc-200 bg-white"
            }`}
          >
            {/* HEADER */}
            <div
              className={`flex items-center justify-between gap-4 border-b px-5 py-4 ${
                isDark
                  ? "border-zinc-800"
                  : "border-zinc-200"
              }`}
            >
              <div className="min-w-0">
                <DialogTitle
                  className={`truncate text-base font-semibold ${
                    isDark
                      ? "text-white"
                      : "text-[#111827]"
                  }`}
                >
                  {file?.name}
                </DialogTitle>

                <div
                  className={`mt-1 text-xs ${
                    isDark
                      ? "text-zinc-500"
                      : "text-zinc-500"
                  }`}
                >
                  Document preview
                </div>
              </div>

              <button
                type="button"
                onClick={
                  onClose
                }
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? "text-zinc-400 hover:bg-[#1a1f29] hover:text-white"
                    : "text-zinc-500 hover:bg-zinc-100"
                }`}
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* CONTENT */}
            <div
              className={`min-h-0 flex-1 ${
                isDark
                  ? "bg-[#0f1115]"
                  : "bg-zinc-50"
              }`}
            >
              {dialog.loading ? (
                <div className="flex h-full items-center justify-center">
                  <div
                    className={`flex items-center gap-3 text-sm ${
                      isDark
                        ? "text-zinc-400"
                        : "text-zinc-500"
                    }`}
                  >
                    <FiLoader className="h-5 w-5 animate-spin" />
                    Loading preview...
                  </div>
                </div>
              ) : dialog.url &&
                isImage ? (
                <div className="flex h-full w-full items-center justify-center p-6">
                  <img
                    src={
                      dialog.url
                    }
                    alt={
                      file?.name ||
                      "Document preview"
                    }
                    className="max-h-full max-w-full rounded-xl border border-zinc-200 bg-white object-contain shadow-sm"
                  />
                </div>
              ) : dialog.url &&
                isPdf ? (
                <iframe
                  title={
                    file?.name ||
                    "Document preview"
                  }
                  src={
                    dialog.url
                  }
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center">
                  <div>
                    <FiFile
                      className={`mx-auto h-10 w-10 ${
                        isDark
                          ? "text-zinc-600"
                          : "text-zinc-300"
                      }`}
                    />

                    <div
                      className={`mt-4 text-sm font-semibold ${
                        isDark
                          ? "text-white"
                          : "text-[#111827]"
                      }`}
                    >
                      Preview not available
                    </div>

                    <div
                      className={`mt-2 text-sm ${
                        isDark
                          ? "text-zinc-500"
                          : "text-zinc-500"
                      }`}
                    >
                      This document cannot be
                      previewed in the browser.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* FOOTER */}
            <div
              className={`flex items-center justify-between border-t px-5 py-4 ${
                isDark
                  ? "border-zinc-800"
                  : "border-zinc-200"
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs ${
                  isDark
                    ? "text-zinc-500"
                    : "text-zinc-500"
                }`}
              >
                {isPdf ? (
                  <FiFileText className="h-4 w-4" />
                ) : isImage ? (
                  <FiImage className="h-4 w-4" />
                ) : (
                  <FiFile className="h-4 w-4" />
                )}

                Preview
              </div>

              <button
                type="button"
                onClick={
                  onClose
                }
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isDark
                    ? "bg-white text-[#111827] hover:bg-zinc-200"
                    : "bg-[#111827] text-white hover:bg-[#1f2937]"
                }`}
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    );
  }

  return null;
};

export default DocumentDialogs;