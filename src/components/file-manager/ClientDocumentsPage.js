import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useClientTheme } from "../../context/ClientThemeContext";
import { useAuth } from "../../context/AuthContext";

import DocumentSidebar from "./DocumentSidebar";
import DocumentContent from "./DocumentContent";
import ClientRequestDialog from "../client-requests/ClientRequestDialog";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
]);

const ALLOWED_EXTENSIONS = new Set([
  "pdf",
  "jpg",
  "jpeg",
  "png",
]);

const ClientDocumentsPage = () => {
  const { theme } = useClientTheme();
  const isDark = theme === "dark";

  const {
    user,
    getTaxCases,
    createTaxCase,
    getTaxChecklist,
    uploadDocument,
    createClientRequest,
  } = useAuth();

  const [taxCases, setTaxCases] = useState([]);
  const [selectedTaxCaseId, setSelectedTaxCaseId] = useState(null);
  const [checklist, setChecklist] = useState(null);

  const [initialLoading, setInitialLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [info, setInfo] = useState("");

  const [mobileOpen, setMobileOpen] = useState(false);
  const [clientRequestOpen, setClientRequestOpen] = useState(false);
  const [guidedEntryOpen, setGuidedEntryOpen] = useState(false);

  const loadSequence = useRef(0);

  const role = String(
    user?.role || user?.backendRole || ""
  ).toUpperCase();

  const canCreateTaxCase = role === "CLIENT";

  // --------------------------------------------------
  // LOAD CHECKLIST
  // --------------------------------------------------

  const loadChecklist = useCallback(
    async (taxCaseId) => {
      if (!taxCaseId) {
        setChecklist(null);
        return null;
      }

      const data = await getTaxChecklist(taxCaseId);
      setChecklist(data || null);

      return data;
    },
    [getTaxChecklist]
  );

  // --------------------------------------------------
  // LOAD TAX CASES
  // --------------------------------------------------

  const loadTaxCases = useCallback(
    async ({
      initial = false,
      preferredId = null,
    } = {}) => {
      const sequence = ++loadSequence.current;

      if (initial) {
        setInitialLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      try {
        const allCases = [];
        let page = 1;
        let totalPages = 1;

        do {
          const response = await getTaxCases({
            page,
            pageSize: 20,
          });

          const items = Array.isArray(response?.items)
            ? response.items
            : Array.isArray(response)
              ? response
              : [];

          allCases.push(...items);

          totalPages = Math.max(
            1,
            Number(response?.totalPages) || 1
          );

          if (items.length === 0) {
            break;
          }

          page += 1;
        } while (page <= totalPages);

        const sorted = allCases.sort(
          (a, b) => Number(b.taxYear) - Number(a.taxYear)
        );

        if (sequence !== loadSequence.current) {
          return false;
        }

        setTaxCases(sorted);

        const desiredId = preferredId || selectedTaxCaseId;

        const selected =
          sorted.find((item) => item.id === desiredId) ||
          sorted[0] ||
          null;

        setSelectedTaxCaseId(selected?.id || null);

        if (selected) {
          await loadChecklist(selected.id);
        } else {
          setChecklist(null);
        }

        return true;
      } catch (err) {
        if (sequence === loadSequence.current) {
          setError(
            err?.message || "Could not load tax cases."
          );
        }

        return false;
      } finally {
        if (sequence === loadSequence.current) {
          setInitialLoading(false);
          setRefreshing(false);
        }
      }
    },
    [
      getTaxCases,
      loadChecklist,
      selectedTaxCaseId,
    ]
  );

  // --------------------------------------------------
  // INITIAL LOAD
  // --------------------------------------------------

  useEffect(() => {
    loadTaxCases({ initial: true });

    // Load only when the page mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --------------------------------------------------
  // SELECT TAX YEAR
  // --------------------------------------------------

  const handleSelectTaxCase = async (taxCase) => {
    if (!taxCase?.id) {
      return;
    }

    setSelectedTaxCaseId(taxCase.id);
    setChecklist(null);
    setMobileOpen(false);

    setError("");
    setSuccess("");
    setInfo("");
    setRefreshing(true);

    try {
      await loadChecklist(taxCase.id);
    } catch (err) {
      setError(
        err?.message || "Could not load the tax checklist."
      );
    } finally {
      setRefreshing(false);
    }
  };

  // --------------------------------------------------
  // CREATE TAX YEAR
  // --------------------------------------------------

  const handleCreateTaxYear = async (year) => {
    const taxYear = Number(year);

    if (!canCreateTaxCase) {
      setError("Only client accounts can create a tax year.");
      return false;
    }

    if (
      !Number.isInteger(taxYear) ||
      taxYear < 1900 ||
      taxYear > 9998
    ) {
      setError("Please enter a valid tax year.");
      return false;
    }

    const existing = taxCases.find(
      (item) => Number(item.taxYear) === taxYear
    );

    if (existing) {
      setError(`Tax year ${taxYear} already exists.`);
      await handleSelectTaxCase(existing);
      return false;
    }

    setError("");
    setSuccess("");
    setInfo("");

    try {
      const created = await createTaxCase(taxYear);

      const refreshed = await loadTaxCases({
        preferredId: created?.id || null,
      });

      if (!refreshed) {
        return false;
      }

      setSuccess(
        `Tax year ${taxYear} was created successfully.`
      );

      return true;
    } catch (err) {
      setError(
        err?.message ||
          `Could not create tax year ${taxYear}.`
      );

      return false;
    }
  };

  // --------------------------------------------------
  // UPLOAD DOCUMENTS
  // --------------------------------------------------

  const handleUploadFiles = async (files, target) => {
    const fileList = Array.from(files || []);

    if (fileList.length === 0) {
      return false;
    }

    for (const file of fileList) {
      const extension =
        file.name.split(".").pop()?.toLowerCase() || "";

      if (
        !ALLOWED_EXTENSIONS.has(extension) ||
        (file.type && !ALLOWED_TYPES.has(file.type))
      ) {
        setError(
          `${file.name}: Only PDF, JPG, and PNG files are allowed.`
        );

        return false;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(
          `${file.name}: The current API allows a maximum of 10 MiB per file.`
        );

        return false;
      }
    }

    setUploading(true);
    setError("");
    setSuccess("");
    setInfo("");

    let uploadedCount = 0;

    try {
      for (const file of fileList) {
        // The current POST /documents endpoint stores the file.
        // It does not accept a tax case or checklist item ID.
        await uploadDocument(file);
        uploadedCount += 1;
      }

      setSuccess(
        uploadedCount === 1
          ? "Document uploaded successfully."
          : `${uploadedCount} documents uploaded successfully.`
      );

      if (target?.itemName) {
        setInfo(
          `The file was uploaded to your account, but it is not linked to "${target.itemName}". The current API does not yet support linking uploads to checklist items.`
        );
      } else {
        setInfo(
          "The files were uploaded to your account. Linking them to checklist items requires an additional backend endpoint."
        );
      }

      return true;
    } catch (err) {
      setError(
        uploadedCount > 0
          ? `${uploadedCount} file(s) uploaded. ${
              err?.message || "Another upload failed."
            }`
          : err?.message || "Could not upload documents."
      );

      return false;
    } finally {
      setUploading(false);
    }
  };

  // --------------------------------------------------
  // CLIENT REQUESTS
  // --------------------------------------------------

  const handleSubmitClientRequest = async (description) => {
    try {
      await createClientRequest(description);

      setClientRequestOpen(false);
      setError("");
      setInfo("");
      setSuccess("Your request was sent successfully.");
    } catch (err) {
      throw new Error(
        err?.message || "Could not send your request."
      );
    }
  };

  // --------------------------------------------------
  // SELECTED TAX CASE
  // --------------------------------------------------

  const selectedTaxCase =
    taxCases.find(
      (item) => item.id === selectedTaxCaseId
    ) || null;

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div
      className={`flex min-h-screen w-full ${
        isDark ? "bg-[#101114]" : "bg-[#f8f7f5]"
      }`}
    >
      {/* DESKTOP SIDEBAR */}
      <aside
        className={`hidden min-h-screen w-[320px] shrink-0 border-r xl:w-[350px] lg:block ${
          isDark
            ? "border-zinc-800 bg-[#101114]"
            : "border-[#e5e2df] bg-white"
        }`}
      >
        <DocumentSidebar
          taxCases={taxCases}
          selectedTaxCaseId={selectedTaxCaseId}
          isDark={isDark}
          canCreateTaxCase={canCreateTaxCase}
          onSelectTaxCase={handleSelectTaxCase}
          onCreateTaxCase={handleCreateTaxYear}
        />
      </aside>

      {/* MOBILE SIDEBAR */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/40"
          />

          <div
            className={`absolute bottom-0 left-0 top-0 w-[320px] max-w-[88vw] overflow-y-auto shadow-xl ${
              isDark ? "bg-[#101114]" : "bg-white"
            }`}
          >
            <DocumentSidebar
              taxCases={taxCases}
              selectedTaxCaseId={selectedTaxCaseId}
              isDark={isDark}
              mobile
              canCreateTaxCase={canCreateTaxCase}
              onCloseMobile={() => setMobileOpen(false)}
              onSelectTaxCase={handleSelectTaxCase}
              onCreateTaxCase={handleCreateTaxYear}
            />
          </div>
        </div>
      )}

      {/* MAIN CONTENT — FULL WIDTH */}
      <main className="min-w-0 flex-1">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open tax years"
          className={`fixed left-3 top-3 z-30 rounded-lg border p-2 lg:hidden ${
            isDark
              ? "border-zinc-700 bg-[#18191d] text-white"
              : "border-zinc-200 bg-white text-zinc-800"
          }`}
        >
          ☰
        </button>

        <DocumentContent
          selectedTaxCase={selectedTaxCase}
          checklist={checklist}
          isDark={isDark}
          initialLoading={initialLoading}
          refreshing={refreshing}
          uploading={uploading}
          user={user}
          onUploadFiles={handleUploadFiles}
          onNewRequest={() => {
            setError("");
            setClientRequestOpen(true);
          }}
          onStartGuidedEntry={() => {
            setGuidedEntryOpen(true);
          }}
          onRefresh={() => loadTaxCases()}
        />
      </main>

      {/* GUIDED ENTRY NOTICE */}
      {guidedEntryOpen && (
        <div className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 p-4">
          <div
            className={`w-full max-w-md rounded-xl border p-5 shadow-2xl ${
              isDark
                ? "border-zinc-700 bg-[#171717] text-white"
                : "border-[#e8e1dc] bg-white text-zinc-900"
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
              Step-by-step entry
            </p>

            <h2 className="mt-2 text-base font-bold">
              Guided entry
            </h2>

            <p
              className={`mt-2 text-sm leading-6 ${
                isDark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              Saving guided tax information requires a backend
              endpoint that is not currently available. This form
              is not connected to the database yet.
            </p>

            <button
              type="button"
              onClick={() => setGuidedEntryOpen(false)}
              className={`mt-4 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                isDark
                  ? "bg-white text-zinc-900"
                  : "bg-[#202124] text-white"
              }`}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* CLIENT REQUEST DIALOG */}
      <ClientRequestDialog
        open={clientRequestOpen}
        mode="create"
        request={null}
        document={null}
        onClose={() => setClientRequestOpen(false)}
        onSubmit={handleSubmitClientRequest}
      />

      {/* GLOBAL MESSAGES */}
      {(error || success || info) && (
        <div className="pointer-events-none fixed bottom-4 right-4 z-[300] w-[min(420px,calc(100vw-2rem))] space-y-2">
          {error && (
            <div
              className={`pointer-events-auto rounded-xl border p-3 text-sm shadow-xl ${
                isDark
                  ? "border-red-900/60 bg-[#211416] text-red-300"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError("")}
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {!error && success && (
            <div
              className={`pointer-events-auto rounded-xl border p-3 text-sm shadow-xl ${
                isDark
                  ? "border-emerald-900/50 bg-[#101914] text-emerald-300"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span>{success}</span>
                <button
                  type="button"
                  onClick={() => setSuccess("")}
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {info && (
            <div
              className={`pointer-events-auto rounded-xl border p-3 text-sm shadow-xl ${
                isDark
                  ? "border-zinc-700 bg-[#171717] text-zinc-300"
                  : "border-zinc-200 bg-white text-zinc-600"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span>{info}</span>
                <button
                  type="button"
                  onClick={() => setInfo("")}
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ClientDocumentsPage;