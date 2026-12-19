import React, { useMemo, useState } from "react";

import {
  FiAlertCircle,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiChevronRight,
  FiCreditCard,
  FiFileText,
  FiHome,
  FiInfo,
  FiLoader,
  FiMessageSquare,
  FiPlus,
  FiRefreshCw,
  FiShield,
  FiUploadCloud,
  FiUser,
  FiX,
} from "react-icons/fi";

// --------------------------------------------------
// CATEGORY LABELS
// --------------------------------------------------

const CATEGORY_NAMES = {
  PERSONAL_DETAILS: {
    en: "Personal details",
    icon: FiUser,
  },
  INCOME_AND_SALARY_CERTIFICATES: {
    en: "Income & salary certificates",
    icon: FiBriefcase,
  },
  INCOME_SALARY_CERTIFICATES: {
    en: "Income & salary certificates",
    icon: FiBriefcase,
  },
  INCOME_SALARY: {
    en: "Income & salary certificates",
    icon: FiBriefcase,
  },
  BANK_AND_SECURITIES: {
    en: "Bank & securities",
    icon: FiHome,
  },
  BANK_SECURITIES: {
    en: "Bank & securities",
    icon: FiHome,
  },
  INSURANCE: {
    en: "Insurance",
    icon: FiShield,
  },
  PILLAR_3A_AND_DEDUCTIONS: {
    en: "Pillar 3a & other deductions",
    icon: FiCheckCircle,
  },
  PILLAR_3A_OTHER_DEDUCTIONS: {
    en: "Pillar 3a & other deductions",
    icon: FiCheckCircle,
  },
  PILLAR_3A_DEDUCTIONS: {
    en: "Pillar 3a & other deductions",
    icon: FiCheckCircle,
  },
  PROFESSIONAL_EXPENSES: {
    en: "Professional expenses",
    icon: FiBriefcase,
  },
  REAL_ESTATE: {
    en: "Real estate",
    icon: FiHome,
  },
  OTHER_DOCUMENTS: {
    en: "Other documents",
    icon: FiFileText,
  },
};

const FALLBACK_CATEGORY_NAMES = [
  "Personal details",
  "Income & salary certificates",
  "Bank & securities",
  "Insurance",
  "Pillar 3a & other deductions",
  "Professional expenses",
  "Real estate",
  "Other documents",
];

const FALLBACK_CATEGORY_ICONS = [
  FiUser,
  FiBriefcase,
  FiHome,
  FiShield,
  FiCheckCircle,
  FiBriefcase,
  FiHome,
  FiFileText,
];

const getCategoryName = (category, index = 0) => {
  const key = String(category?.key || "").toUpperCase();
  const known = CATEGORY_NAMES[key];

  if (known) {
    return known.en;
  }

  return (
    category?.name ||
    FALLBACK_CATEGORY_NAMES[index] ||
    "Documents"
  );
};

const getCategoryIcon = (category, index = 0) => {
  const key = String(category?.key || "").toUpperCase();

  if (CATEGORY_NAMES[key]) {
    return CATEGORY_NAMES[key].icon;
  }

  return FALLBACK_CATEGORY_ICONS[index] || FiFileText;
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const formatLabel = (value) => {
  const labels = {
    DOCUMENTS_MISSING: "Documents missing",
    NOT_STARTED: "Not started",
    IN_PROGRESS: "In progress",
    SUBMITTED: "Submitted",
    FILED: "Successfully filed",
    COMPLETED: "Completed",
    START: "Start",
    DETAILS: "Details",
    DOCUMENTS: "Documents",
    REVIEW: "Review",
    FILING: "Filing",
  };

  if (!value) {
    return "Not started";
  }

  const text = String(value).toUpperCase();

  return (
    labels[text] ||
    String(value)
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
};

const formatDate = (value) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
};

const isComplete = (item) =>
  [
    "SUBMITTED",
    "COMPLETED",
    "APPROVED",
    "ACCEPTED",
  ].includes(String(item?.status || "").toUpperCase());

const getCounts = (category) => {
  const items = Array.isArray(category?.items)
    ? category.items
    : [];

  const requiredFromItems = items.filter(
    (item) => item.required
  ).length;

  const submittedFromItems = items.filter(
    (item) => item.required && isComplete(item)
  ).length;

  const missingFromItems = items.filter(
    (item) => item.required && !isComplete(item)
  ).length;

  return {
    items,
    required: Number.isFinite(Number(category?.required))
      ? Number(category.required)
      : requiredFromItems,

    submitted: Number.isFinite(Number(category?.submitted))
      ? Number(category.submitted)
      : submittedFromItems,

    missing: Number.isFinite(Number(category?.missing))
      ? Number(category.missing)
      : missingFromItems,
  };
};

const getMissingDocuments = (categories) => {
  const result = [];

  categories.forEach((category, categoryIndex) => {
    getCounts(category).items.forEach((item) => {
      if (item.required && !isComplete(item)) {
        result.push({
          ...item,
          categoryId: category.id,
          categoryKey: category.key,
          categoryName: getCategoryName(category, categoryIndex),
        });
      }
    });
  });

  return result;
};

// --------------------------------------------------
// MODAL SHELL
// --------------------------------------------------

const ModalShell = ({
  isDark,
  eyebrow,
  title,
  subtitle,
  onClose,
  children,
  footer,
  wide = false,
}) => (
  <div
    className="fixed inset-0 z-[220] flex items-center justify-center bg-black/50 p-3 sm:p-5"
    onMouseDown={(event) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    }}
  >
    <section
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border shadow-2xl ${
        wide ? "max-w-4xl" : "max-w-2xl"
      } ${
        isDark
          ? "border-zinc-700 bg-[#151619] text-white"
          : "border-[#e8e2de] bg-white text-[#202124]"
      }`}
    >
      <header
        className={`flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6 ${
          isDark
            ? "border-zinc-800"
            : "border-zinc-100"
        }`}
      >
        <div className="min-w-0">
          {eyebrow && (
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-red-600">
              {eyebrow}
            </div>
          )}

          <h2 className="mt-1 text-lg font-bold">
            {title}
          </h2>

          {subtitle && (
            <p
              className={`mt-1 text-sm ${
                isDark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            isDark
              ? "text-zinc-400 hover:bg-white/10 hover:text-white"
              : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          }`}
        >
          <FiX className="h-5 w-5" />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
        {children}
      </div>

      {footer && (
        <footer
          className={`flex justify-end gap-2 border-t px-5 py-3 sm:px-6 ${
            isDark
              ? "border-zinc-800"
              : "border-zinc-100"
          }`}
        >
          {footer}
        </footer>
      )}
    </section>
  </div>
);

// --------------------------------------------------
// PRIMARY BUTTON
// --------------------------------------------------

const PrimaryButton = ({
  children,
  onClick,
  isDark,
  type = "button",
  disabled = false,
}) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
      isDark
        ? "bg-white text-[#171717] hover:bg-zinc-200"
        : "bg-[#202124] text-white hover:bg-black"
    }`}
  >
    {children}
  </button>
);

// --------------------------------------------------
// ITEM STATUS
// --------------------------------------------------

const StatusBadge = ({ item, isDark }) => {
  const complete = isComplete(item);

  const optional =
    !item?.required ||
    String(item?.status || "").toUpperCase() === "OPTIONAL";

  const className = complete
    ? isDark
      ? "bg-emerald-400/10 text-emerald-400"
      : "bg-emerald-50 text-emerald-700"
    : optional
      ? isDark
        ? "bg-zinc-700/50 text-zinc-300"
        : "bg-zinc-100 text-zinc-600"
      : isDark
        ? "bg-red-400/10 text-red-400"
        : "bg-red-50 text-red-600";

  const label = complete
    ? "Submitted"
    : optional
      ? "Optional"
      : "Missing";

  return (
    <span
      className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  );
};

// --------------------------------------------------
// CHECKLIST ITEM ROW
// --------------------------------------------------

const ChecklistItemRow = ({
  item,
  category,
  categoryIndex,
  taxYear,
  isDark,
  onUpload,
}) => (
  <div
    className={`flex items-center gap-3 rounded-lg border px-3 py-3.5 ${
      isDark
        ? "border-zinc-800 bg-white/[0.02]"
        : "border-zinc-100 bg-[#fcfbfa]"
    }`}
  >
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
        isDark
          ? "bg-white/[0.045] text-zinc-300"
          : "bg-white text-zinc-500 ring-1 ring-zinc-100"
      }`}
    >
      {isComplete(item) ? (
        <FiCheckCircle className="h-4 w-4 text-emerald-500" />
      ) : (
        <FiFileText className="h-4 w-4" />
      )}
    </span>

    <div className="min-w-0 flex-1">
      <div
        className={`text-sm font-semibold leading-5 ${
          isDark ? "text-zinc-100" : "text-zinc-800"
        }`}
      >
        {item.name}
      </div>

      {item.description && (
        <p
          className={`mt-1 text-sm leading-5 ${
            isDark ? "text-zinc-500" : "text-zinc-500"
          }`}
        >
          {item.description}
        </p>
      )}

      {item.required && (
        <p
          className={`mt-1 text-xs ${
            isDark ? "text-zinc-600" : "text-zinc-400"
          }`}
        >
          Required document
        </p>
      )}
    </div>

    <StatusBadge item={item} isDark={isDark} />

    {!isComplete(item) && item.required && (
      <button
        type="button"
        onClick={() =>
          onUpload({
            categoryId: category.id,
            categoryName: getCategoryName(
              category,
              categoryIndex
            ),
            itemId: item.id,
            itemName: item.name,
            taxYear,
          })
        }
        className="shrink-0 text-sm font-bold text-red-600 hover:text-red-700"
      >
        Upload →
      </button>
    )}
  </div>
);

// --------------------------------------------------
// TAX CHECKLIST MODAL
// --------------------------------------------------

const TaxChecklistModal = ({
  category,
  categoryIndex,
  taxYear,
  isDark,
  onClose,
  onUpload,
}) => {
  const items = getCounts(category).items;

  return (
    <ModalShell
      isDark={isDark}
      eyebrow="TAX CHECKLIST"
      title={`${getCategoryName(category, categoryIndex)} · ${taxYear}`}
      onClose={onClose}
      footer={
        <PrimaryButton isDark={isDark} onClick={onClose}>
          Done
        </PrimaryButton>
      }
    >
      <div className="mb-4">
        <h3
          className={`text-base font-bold ${
            isDark ? "text-white" : "text-zinc-800"
          }`}
        >
          {getCategoryName(category, categoryIndex)} documents
        </h3>

        <p
          className={`mt-1 text-sm ${
            isDark ? "text-zinc-500" : "text-zinc-500"
          }`}
        >
          Review the required documents for this category.
        </p>
      </div>

      <div className="space-y-2">
        {items.length ? (
          items.map((item) => (
            <ChecklistItemRow
              key={item.id}
              item={item}
              category={category}
              categoryIndex={categoryIndex}
              taxYear={taxYear}
              isDark={isDark}
              onUpload={onUpload}
            />
          ))
        ) : (
          <div
            className={`rounded-lg p-6 text-center text-sm ${
              isDark
                ? "bg-white/[0.03] text-zinc-400"
                : "bg-zinc-50 text-zinc-500"
            }`}
          >
            No checklist items are available for this category.
          </div>
        )}
      </div>
    </ModalShell>
  );
};

// --------------------------------------------------
// OVERVIEW — ALL DOCUMENTS
// --------------------------------------------------

const AllDocumentsModal = ({
  categories,
  taxYear,
  isDark,
  onClose,
  onUpload,
}) => (
  <ModalShell
    isDark={isDark}
    eyebrow="OVERVIEW"
    title={`All documents ${taxYear}`}
    onClose={onClose}
    wide
    footer={
      <PrimaryButton isDark={isDark} onClick={onClose}>
        Done
      </PrimaryButton>
    }
  >
    <div className="space-y-6">
      {categories.map((category, categoryIndex) => {
        const items = getCounts(category).items;

        return (
          <section key={category.id}>
            <h3
              className={`mb-3 text-base font-bold ${
                isDark ? "text-white" : "text-zinc-800"
              }`}
            >
              {getCategoryName(category, categoryIndex)}
            </h3>

            {items.length ? (
              <div className="space-y-2">
                {items.map((item) => (
                  <ChecklistItemRow
                    key={item.id}
                    item={item}
                    category={category}
                    categoryIndex={categoryIndex}
                    taxYear={taxYear}
                    isDark={isDark}
                    onUpload={onUpload}
                  />
                ))}
              </div>
            ) : (
              <p
                className={`rounded-lg px-3 py-3 text-sm ${
                  isDark
                    ? "bg-white/[0.025] text-zinc-500"
                    : "bg-zinc-50 text-zinc-500"
                }`}
              >
                No checklist items.
              </p>
            )}
          </section>
        );
      })}
    </div>
  </ModalShell>
);

// --------------------------------------------------
// DOCUMENT UPLOAD MODAL
// --------------------------------------------------

const UploadModal = ({
  categories,
  taxYear,
  initialTarget,
  isDark,
  uploading,
  onClose,
  onUploadFiles,
}) => {
  const initialCategoryId =
    initialTarget?.categoryId ||
    categories[0]?.id ||
    "";

  const [categoryId, setCategoryId] =
    useState(initialCategoryId);

  const activeCategory =
    categories.find(
      (category) => category.id === categoryId
    ) ||
    categories[0] ||
    null;

  const activeIndex = Math.max(
    0,
    categories.findIndex(
      (category) => category.id === activeCategory?.id
    )
  );

  const activeItems = getCounts(activeCategory || {}).items;

  const firstMissing =
    activeItems.find(
      (item) => item.required && !isComplete(item)
    ) ||
    activeItems[0] ||
    null;

  const [itemId, setItemId] = useState(
    initialTarget?.itemId ||
      firstMissing?.id ||
      "__additional__"
  );

  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [validationError, setValidationError] = useState("");

  // --------------------------------------------------
  // ADD FILES
  // --------------------------------------------------

  const addFiles = (incoming) => {
    setValidationError("");

    const next = Array.from(incoming || []);

    if (!next.length) {
      return;
    }

    const permitted = [];

    for (const file of next) {
      const extension =
        file.name.split(".").pop()?.toLowerCase() || "";

      if (
        !["pdf", "jpg", "jpeg", "png"].includes(extension) ||
        (file.type &&
          ![
            "application/pdf",
            "image/jpeg",
            "image/png",
          ].includes(file.type))
      ) {
        setValidationError(
          `${file.name}: Only PDF, JPG, and PNG files are supported.`
        );
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        setValidationError(
          `${file.name}: The current backend limit is 10 MiB per file.`
        );
        return;
      }

      permitted.push(file);
    }

    setFiles((current) => {
      const known = new Set(
        current.map(
          (file) =>
            `${file.name}:${file.size}:${file.lastModified}`
        )
      );

      const newFiles = permitted.filter(
        (file) =>
          !known.has(
            `${file.name}:${file.size}:${file.lastModified}`
          )
      );

      return [...current, ...newFiles];
    });
  };

  // --------------------------------------------------
  // CHANGE CATEGORY
  // --------------------------------------------------

  const changeCategory = (nextId) => {
    setCategoryId(nextId);

    const nextCategory = categories.find(
      (category) => category.id === nextId
    );

    const nextItems = getCounts(nextCategory || {}).items;

    const nextDefault =
      nextItems.find(
        (item) => item.required && !isComplete(item)
      ) ||
      nextItems[0];

    setItemId(nextDefault?.id || "__additional__");
  };

  // --------------------------------------------------
  // SUBMIT UPLOAD
  // --------------------------------------------------

  const handleSubmit = async (event) => {
    event?.preventDefault?.();

    if (!files.length) {
      setValidationError("Please select at least one file.");
      return;
    }

    const selectedItem =
      activeItems.find(
        (item) => item.id === itemId
      ) || null;

    const target = {
      taxYear,
      categoryId: activeCategory?.id || null,
      categoryName: activeCategory
        ? getCategoryName(activeCategory, activeIndex)
        : "",
      itemId: selectedItem?.id || null,
      itemName:
        itemId === "__additional__"
          ? "Additional document"
          : selectedItem?.name || "Additional document",
      isAdditional: itemId === "__additional__",
    };

    const succeeded = await onUploadFiles(files, target);

    if (succeeded) {
      onClose();
    }
  };

  return (
    <ModalShell
      isDark={isDark}
      eyebrow="DOCUMENT UPLOAD"
      title={`Documents for ${taxYear}`}
      onClose={onClose}
      wide
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={uploading}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold ${
              isDark
                ? "text-zinc-300 hover:bg-white/5"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            Cancel
          </button>

          <PrimaryButton
            isDark={isDark}
            disabled={uploading || !files.length}
            onClick={handleSubmit}
          >
            {uploading ? (
              <>
                <FiLoader className="h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              "Add files"
            )}
          </PrimaryButton>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* DROP ZONE */}
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragActive(false);
            addFiles(event.dataTransfer.files);
          }}
          className={`flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-7 text-center transition ${
            dragActive
              ? "border-red-500 bg-red-500/5"
              : isDark
                ? "border-zinc-700 bg-white/[0.02] hover:bg-white/[0.04]"
                : "border-zinc-300 bg-[#faf9f8] hover:bg-zinc-50"
          }`}
        >
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              isDark
                ? "bg-white/[0.06] text-zinc-200"
                : "bg-white text-zinc-600 shadow-sm"
            }`}
          >
            <FiUploadCloud className="h-6 w-6" />
          </span>

          <span
            className={`mt-4 text-base font-bold ${
              isDark ? "text-white" : "text-zinc-800"
            }`}
          >
            Drop files here
          </span>

          <span
            className={`mt-1.5 text-sm ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            or select PDF, JPG, and PNG files
          </span>

          <span
            className={`mt-2 text-xs ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            PDF, JPG, PNG · Maximum 10 MiB per file
          </span>

          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            multiple
            className="hidden"
            onChange={(event) => {
              addFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </label>

        {validationError && (
          <p className="rounded-lg bg-red-500/10 px-3 py-2.5 text-sm text-red-600">
            {validationError}
          </p>
        )}

        {/* SELECTED FILES */}
        {files.length > 0 && (
          <div
            className={`rounded-lg border p-3.5 ${
              isDark
                ? "border-zinc-800"
                : "border-zinc-200"
            }`}
          >
            <div
              className={`mb-3 text-sm font-semibold ${
                isDark ? "text-zinc-300" : "text-zinc-700"
              }`}
            >
              {files.length} selected{" "}
              {files.length === 1 ? "file" : "files"}
            </div>

            <div className="space-y-2">
              {files.map((file, index) => (
                <div
                  key={`${file.name}:${file.lastModified}:${index}`}
                  className={`flex items-center gap-2.5 text-sm ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  <FiFileText className="h-4 w-4 shrink-0" />

                  <span className="min-w-0 flex-1 truncate">
                    {file.name}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setFiles((current) =>
                        current.filter(
                          (_, itemIndex) => itemIndex !== index
                        )
                      )
                    }
                    aria-label={`Remove ${file.name}`}
                    className="rounded p-1 hover:bg-black/5"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHECKLIST CATEGORY AND DOCUMENT */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span
              className={`mb-2 block text-sm font-semibold ${
                isDark ? "text-zinc-300" : "text-zinc-700"
              }`}
            >
              Checklist folder
            </span>

            <select
              value={categoryId}
              onChange={(event) =>
                changeCategory(event.target.value)
              }
              className={`w-full rounded-lg border px-3 py-3 text-sm outline-none ${
                isDark
                  ? "border-zinc-700 bg-[#1b1c20] text-zinc-200"
                  : "border-zinc-200 bg-white text-zinc-800"
              }`}
            >
              {categories.map((category, index) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {getCategoryName(category, index)}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span
              className={`mb-2 block text-sm font-semibold ${
                isDark ? "text-zinc-300" : "text-zinc-700"
              }`}
            >
              Document
            </span>

            <select
              value={itemId}
              onChange={(event) =>
                setItemId(event.target.value)
              }
              className={`w-full rounded-lg border px-3 py-3 text-sm outline-none ${
                isDark
                  ? "border-zinc-700 bg-[#1b1c20] text-zinc-200"
                  : "border-zinc-200 bg-white text-zinc-800"
              }`}
            >
              {activeItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}

              <option value="__additional__">
                Additional document
              </option>
            </select>
          </label>
        </div>

        {/* BACKEND NOTICE */}
        <div
          className={`flex items-start gap-2.5 rounded-lg px-3.5 py-3 ${
            isDark
              ? "bg-amber-400/[0.06] text-zinc-400"
              : "bg-amber-50 text-zinc-600"
          }`}
        >
          <FiInfo className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />

          <p className="text-sm leading-5">
            Files are uploaded to your account through the backend.
            The current API does not yet save the selected
            checklist-folder and document association, so the
            checklist status will not change automatically.
          </p>
        </div>
      </form>
    </ModalShell>
  );
};

// --------------------------------------------------
// MAIN DASHBOARD
// --------------------------------------------------

const DocumentContent = ({
  selectedTaxCase,
  checklist,
  isDark,
  initialLoading,
  refreshing,
  uploading,
  user,
  onUploadFiles,
  onNewRequest,
  onStartGuidedEntry,
  onRefresh,
}) => {
  const [checklistCategory, setChecklistCategory] = useState(null);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [uploadTarget, setUploadTarget] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const categories = useMemo(() => {
    const value = Array.isArray(checklist?.categories)
      ? checklist.categories
      : [];

    return [...value].sort(
      (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
    );
  }, [checklist]);

  const missingDocuments = useMemo(
    () => getMissingDocuments(categories),
    [categories]
  );

  const totals = useMemo(
    () =>
      categories.reduce(
        (sum, category) => {
          const counts = getCounts(category);

          sum.required += counts.required;
          sum.submitted += counts.submitted;
          sum.missing += counts.missing;

          return sum;
        },
        {
          required: 0,
          submitted: 0,
          missing: 0,
        }
      ),
    [categories]
  );

  const progress =
    totals.required > 0
      ? Math.min(
          100,
          Math.round(
            (totals.submitted / totals.required) * 100
          )
        )
      : 0;

  const selectedCategoryIndex = categories.findIndex(
    (category) => category.id === checklistCategory?.id
  );

  const displayName =
    user?.firstName ||
    user?.name ||
    user?.email?.split("@")[0] ||
    "";

  const stageSteps = [
    "Start",
    "Details",
    "Documents",
    "Review",
    "Filing",
  ];

  const currentStage = String(
    selectedTaxCase?.currentStage || "START"
  ).toUpperCase();

  const stageKeys = [
    "START",
    "DETAILS",
    "DOCUMENTS",
    "REVIEW",
    "FILING",
  ];

  const stageIndex = Math.max(
    0,
    stageKeys.indexOf(currentStage)
  );

  // --------------------------------------------------
  // OPEN UPLOAD MODAL
  // --------------------------------------------------

  const openUpload = (target = null) => {
    setChecklistCategory(null);
    setOverviewOpen(false);
    setUploadTarget(target);
    setUploadOpen(true);
  };

  const uploadFromItem = (target) => {
    openUpload(target);
  };

  // --------------------------------------------------
  // HANDLE UPLOAD
  // --------------------------------------------------

  const handleUploadSubmit = async (files, target) => {
    const succeeded = await onUploadFiles?.(files, target);

    if (succeeded) {
      setUploadOpen(false);
      setUploadTarget(null);
    }

    return Boolean(succeeded);
  };

  // --------------------------------------------------
  // LOADING STATE
  // --------------------------------------------------

  if (initialLoading) {
    return (
      <div
        className={`min-h-screen w-full py-5 ${
          isDark ? "bg-[#101114]" : "bg-[#f8f7f5]"
        }`}
      >
        <div className="animate-pulse space-y-4">
          <div
            className={`h-8 w-80 max-w-full rounded ${
              isDark ? "bg-white/10" : "bg-zinc-200"
            }`}
          />

          <div
            className={`h-28 rounded-xl ${
              isDark ? "bg-white/5" : "bg-zinc-100"
            }`}
          />

          <div
            className={`h-24 rounded-xl ${
              isDark ? "bg-white/5" : "bg-zinc-100"
            }`}
          />

          <div
            className={`h-64 rounded-xl ${
              isDark ? "bg-white/5" : "bg-zinc-100"
            }`}
          />
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // NO TAX CASE
  // --------------------------------------------------

  if (!selectedTaxCase) {
    return (
      <div
        className={`min-h-screen w-full px-0 py-5 ${
          isDark ? "bg-[#101114]" : "bg-[#f8f7f5]"
        }`}
      >
        <div className="flex flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-red-600">
              Private Tax Portal
            </p>

            <h1
              className={`mt-2 text-3xl font-bold ${
                isDark ? "text-white" : "text-[#202124]"
              }`}
            >
              Your tax return
            </h1>

            <p
              className={`mt-2 text-sm ${
                isDark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              Create a tax case in the sidebar to open its checklist.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${
              isDark
                ? "border-zinc-700 text-zinc-300"
                : "border-zinc-200 bg-white text-zinc-700"
            }`}
          >
            <FiRefreshCw className="mr-2 inline h-4 w-4" />
            Refresh
          </button>
        </div>

        <div
          className={`mx-5 mt-6 rounded-xl border p-8 text-center ${
            isDark
              ? "border-zinc-800 bg-[#151515]"
              : "border-[#e8e1dc] bg-white"
          }`}
        >
          <FiCalendar
            className={`mx-auto h-9 w-9 ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          />

          <h2
            className={`mt-4 text-lg font-bold ${
              isDark ? "text-white" : "text-zinc-800"
            }`}
          >
            No tax years yet
          </h2>

          <p
            className={`mt-2 text-sm ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Create a tax case using the plus button in the left sidebar.
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // DASHBOARD
  // --------------------------------------------------

  return (
    <div
      className={`min-h-screen w-full px-0 py-5 ${
        isDark ? "bg-[#101114]" : "bg-[#f8f7f5]"
      }`}
    >
      {/* HEADER */}
      <header className="flex flex-col gap-3 px-5 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-red-600">
            Hello{displayName ? `, ${displayName}` : ""}
          </div>

          <h1
            className={`mt-2 text-3xl font-bold leading-tight tracking-tight ${
              isDark ? "text-white" : "text-[#202124]"
            }`}
          >
            Your tax return {selectedTaxCase.taxYear}
          </h1>

          <p
            className={`mt-2 text-sm ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Start with an upload or guided entry.
          </p>
        </div>

     
      </header>

      {/* STATUS PANEL */}
      <section
        className={`relative mx-5 mt-5 overflow-hidden rounded-xl px-5 py-5 text-white sm:px-6 ${
          isDark ? "bg-[#1a1918]" : "bg-[#1e1d1c]"
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full p-[4px]"
            style={{
              background: `conic-gradient(#ef4444 ${
                progress * 3.6
              }deg, #454545 0deg)`,
            }}
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#252423]">
              <span className="text-sm font-bold">
                {progress}%
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-red-300">
              Overall status
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold">
                {formatLabel(selectedTaxCase.status)}
              </h2>

              <span className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-zinc-300">
                {formatLabel(selectedTaxCase.currentStage)}
              </span>
            </div>

            <p className="mt-1.5 text-sm text-zinc-400">
              Choose upload or step-by-step entry to get started.
            </p>

            <div className="relative mt-4 flex items-start justify-between gap-1">
              <div className="absolute left-1 right-1 top-[4px] h-px bg-white/20" />

              {stageSteps.map((label, index) => (
                <div
                  key={label}
                  className="relative flex min-w-0 flex-1 flex-col items-center"
                >
                  <span
                    className={`z-10 h-2 w-2 rounded-full border ${
                      index <= stageIndex
                        ? "border-red-400 bg-red-500"
                        : "border-zinc-600 bg-[#292827]"
                    }`}
                  />

                  <span
                    className={`mt-2 text-center text-xs ${
                      index <= stageIndex
                        ? "text-zinc-200"
                        : "text-zinc-500"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden w-[160px] shrink-0 border-l border-white/10 pl-5 sm:block">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-red-300">
              Filing deadline
            </div>

            <div className="mt-2 text-base font-bold">
              {formatDate(selectedTaxCase.filingDeadline)}
            </div>

            <div className="mt-1 text-xs text-zinc-400">
              Ordinary deadline
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-white/10 pt-3 sm:hidden">
          <span className="text-sm text-zinc-400">
            Filing deadline: {formatDate(selectedTaxCase.filingDeadline)}
          </span>
        </div>
      </section>

      {/* ENTRY OPTIONS */}
      <section className="mt-5 px-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.13em] text-red-600">
            How would you like to start?
          </div>

          <h2
            className={`mt-1.5 text-base font-bold ${
              isDark ? "text-white" : "text-[#202124]"
            }`}
          >
            Choose the option that works for you
          </h2>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-2">
          <button
            type="button"
            onClick={() => openUpload(null)}
            disabled={uploading}
            className={`relative min-h-[112px] overflow-hidden rounded-xl border p-4 text-left transition ${
              isDark
                ? "border-red-500/40 bg-[#151515] hover:bg-white/[0.035]"
                : "border-red-200 bg-white hover:bg-[#fffdfc]"
            }`}
          >
            <span className="absolute right-0 top-0 bg-red-600 px-3 py-1.5 text-xs font-bold uppercase text-white">
              Recommended
            </span>

            <div className="flex items-start gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  isDark
                    ? "bg-red-500/10 text-red-400"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {uploading ? (
                  <FiLoader className="h-5 w-5 animate-spin" />
                ) : (
                  <FiUploadCloud className="h-5 w-5" />
                )}
              </span>

              <span className="min-w-0 flex-1 pr-5">
                <span
                  className={`block text-base font-bold ${
                    isDark ? "text-zinc-100" : "text-zinc-800"
                  }`}
                >
                  Upload documents
                </span>

                <span
                  className={`mt-1.5 block text-sm leading-5 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  Upload your documents securely and choose the relevant checklist item.
                </span>

                <span className="mt-3 block text-sm font-bold text-red-600">
                  Start upload →
                </span>
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onStartGuidedEntry}
            className={`min-h-[112px] rounded-xl border p-4 text-left transition ${
              isDark
                ? "border-zinc-800 bg-[#151515] hover:bg-white/[0.035]"
                : "border-[#e8e1dc] bg-white hover:bg-zinc-50"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  isDark
                    ? "bg-white/10 text-zinc-200"
                    : "bg-[#222222] text-white"
                }`}
              >
                <FiFileText className="h-5 w-5" />
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className={`block text-base font-bold ${
                    isDark ? "text-zinc-100" : "text-zinc-800"
                  }`}
                >
                  Step-by-step entry
                </span>

                <span
                  className={`mt-1.5 block text-sm leading-5 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  Answer a few questions and see what is still missing.
                </span>

                <span className="mt-3 block text-sm font-bold text-red-600">
                  Start entry →
                </span>
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* TAX CHECKLIST */}
      <section
        className={`mx-5 mt-4 rounded-xl border p-4 ${
          isDark
            ? "border-zinc-800 bg-[#151515]"
            : "border-[#e8e1dc] bg-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.13em] text-red-600">
              Tax checklist
            </div>

            <h2
              className={`mt-1.5 text-base font-bold ${
                isDark ? "text-white" : "text-[#202124]"
              }`}
            >
              Tax year {selectedTaxCase.taxYear}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openUpload(null)}
            className="shrink-0 text-sm font-bold text-red-600"
          >
            + Add documents
          </button>
        </div>

        {categories.length === 0 ? (
          <div
            className={`mt-3 rounded-lg p-4 text-sm ${
              isDark
                ? "bg-white/[0.025] text-zinc-400"
                : "bg-zinc-50 text-zinc-500"
            }`}
          >
            {refreshing
              ? "Loading checklist..."
              : "No checklist categories available."}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {categories.map((category, index) => {
              const counts = getCounts(category);
              const Icon = getCategoryIcon(category, index);
              const complete = counts.missing === 0;
              const optionalOnly = counts.required === 0;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setChecklistCategory(category)}
                  className={`min-h-[100px] rounded-lg border p-3.5 text-left transition ${
                    isDark
                      ? "border-zinc-800 bg-white/[0.015] hover:bg-white/[0.04]"
                      : "border-[#eee8e4] bg-[#fcfaf9] hover:bg-[#f8f5f3]"
                  }`}
                >
                  <span className="flex items-start gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        optionalOnly || complete
                          ? isDark
                            ? "bg-emerald-400/10 text-emerald-400"
                            : "bg-emerald-50 text-emerald-600"
                          : isDark
                            ? "bg-red-400/10 text-red-400"
                            : "bg-red-50 text-red-500"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-bold leading-5 ${
                          isDark ? "text-zinc-100" : "text-zinc-800"
                        }`}
                      >
                        {getCategoryName(category, index)}
                      </span>

                      <span
                        className={`mt-1.5 block text-xs ${
                          isDark ? "text-zinc-500" : "text-zinc-500"
                        }`}
                      >
                        {counts.submitted} of {counts.required} submitted
                      </span>

                      <span
                        className={`mt-1.5 block text-xs font-semibold ${
                          optionalOnly || complete
                            ? "text-emerald-600"
                            : "text-red-600"
                        }`}
                      >
                        {optionalOnly
                          ? "Optional / not applicable"
                          : counts.missing > 0
                            ? `${counts.missing} missing`
                            : "Complete"}
                      </span>
                    </span>

                    <FiChevronRight
                      className={`mt-1 h-4 w-4 shrink-0 ${
                        isDark ? "text-zinc-600" : "text-zinc-400"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* BOTTOM CARDS */}
      <section className="mx-5 mt-4 grid grid-cols-1 gap-3 xl:grid-cols-[1.15fr_0.9fr_1fr]">
        {/* MISSING DOCUMENTS */}
        <div
          className={`rounded-xl border p-4 ${
            isDark
              ? "border-zinc-800 bg-[#151515]"
              : "border-[#e8e1dc] bg-white"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  isDark
                    ? "bg-red-400/10 text-red-400"
                    : "bg-red-50 text-red-500"
                }`}
              >
                <FiAlertCircle className="h-4 w-4" />
              </span>

              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-red-600">
                  Missing documents
                </div>

                <h3
                  className={`mt-1 text-base font-bold ${
                    isDark ? "text-white" : "text-zinc-800"
                  }`}
                >
                  {missingDocuments.length} still missing
                </h3>
              </div>
            </div>

            {missingDocuments.length > 3 && (
              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                className="shrink-0 text-sm font-bold text-red-600"
              >
                Show all
              </button>
            )}
          </div>

          <div className="mt-3 space-y-2">
            {missingDocuments.length ? (
              missingDocuments.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 ${
                    isDark
                      ? "bg-white/[0.035]"
                      : "bg-[#faf8f7]"
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-red-500" />

                  <div className="min-w-0 flex-1">
                    <div
                      className={`truncate text-sm font-medium ${
                        isDark ? "text-zinc-300" : "text-zinc-700"
                      }`}
                    >
                      {item.name}
                    </div>

                    <div
                      className={`mt-1 text-xs ${
                        isDark ? "text-zinc-500" : "text-zinc-500"
                      }`}
                    >
                      {item.categoryName}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openUpload({
                        taxYear: selectedTaxCase.taxYear,
                        categoryId: item.categoryId,
                        categoryName: item.categoryName,
                        itemId: item.id,
                        itemName: item.name,
                      })
                    }
                    className="shrink-0 text-sm font-bold text-red-600"
                  >
                    Upload →
                  </button>
                </div>
              ))
            ) : (
              <div
                className={`rounded-md px-3 py-5 text-center text-sm ${
                  isDark
                    ? "bg-white/[0.025] text-zinc-500"
                    : "bg-zinc-50 text-zinc-500"
                }`}
              >
                No missing required documents.
              </div>
            )}
          </div>
        </div>

        {/* PAYMENT */}
        <div
          className={`rounded-xl border p-4 ${
            isDark
              ? "border-zinc-800 bg-[#151515]"
              : "border-[#e8e1dc] bg-white"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                isDark
                  ? "bg-white/10 text-zinc-200"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              <FiCreditCard className="h-4 w-4" />
            </span>

            <div>
              <div
                className={`text-xs font-bold uppercase tracking-[0.12em] ${
                  isDark ? "text-zinc-500" : "text-zinc-500"
                }`}
              >
                Payment
              </div>

              <h3
                className={`mt-1 text-base font-bold ${
                  isDark ? "text-white" : "text-zinc-800"
                }`}
              >
                Not yet due
              </h3>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <span
              className={`text-sm ${
                isDark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              Private tax flat fee
            </span>

            <span
              className={`text-sm font-bold ${
                isDark ? "text-zinc-200" : "text-zinc-800"
              }`}
            >
              CHF 150.00
            </span>
          </div>

          <div className="mt-3 rounded-md bg-rose-300 px-3 py-3 text-center text-sm font-bold text-white">
            Not available yet
          </div>

          <p
            className={`mt-2 text-center text-xs ${
              isDark ? "text-zinc-600" : "text-zinc-400"
            }`}
          >
            Payments are not available in this portal yet.
          </p>
        </div>

        {/* TAX CASE INFORMATION */}
        <div
          className={`rounded-xl border p-4 ${
            isDark
              ? "border-zinc-800 bg-[#151515]"
              : "border-[#e8e1dc] bg-white"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                isDark
                  ? "bg-white/10 text-zinc-200"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              <FiFileText className="h-4 w-4" />
            </span>

            <div>
              <div
                className={`text-xs font-bold uppercase tracking-[0.12em] ${
                  isDark ? "text-zinc-500" : "text-zinc-500"
                }`}
              >
                Tax case information
              </div>

              <h3
                className={`mt-1 text-base font-bold ${
                  isDark ? "text-white" : "text-zinc-800"
                }`}
              >
                Private tax
              </h3>
            </div>
          </div>

          {[
            [
              "Canton",
              user?.stateProvince ||
                user?.canton ||
                "Not provided yet",
            ],
            [
              "Marital status",
              user?.maritalStatus ||
                "Not provided yet",
            ],
            [
              "Mandate number",
              user?.mandateNumber || "—",
            ],
            [
              "Last activity",
              formatDate(selectedTaxCase.updatedAt),
            ],
          ].map(([label, value]) => (
            <div
              key={label}
              className={`flex items-center justify-between gap-3 border-b py-2.5 last:border-b-0 ${
                isDark
                  ? "border-white/[0.05]"
                  : "border-zinc-100"
              }`}
            >
              <span
                className={`text-sm ${
                  isDark ? "text-zinc-500" : "text-zinc-500"
                }`}
              >
                {label}
              </span>

              <span
                className={`max-w-[60%] truncate text-right text-sm font-semibold ${
                  isDark ? "text-zinc-200" : "text-zinc-800"
                }`}
              >
                {value}
              </span>
            </div>
          ))}

          <button
            type="button"
            onClick={onStartGuidedEntry}
            className="mt-3 text-sm font-bold text-red-600"
          >
            Edit details →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-5 flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold text-red-600">
          We are here to help
        </span>

        <span
          className={`text-xs ${
            isDark ? "text-zinc-600" : "text-zinc-400"
          }`}
        >
          Tax portal · Tax year {selectedTaxCase.taxYear}
        </span>

        <button
          type="button"
          onClick={onNewRequest}
          className={`flex items-center gap-1.5 text-sm ${
            isDark ? "text-zinc-500" : "text-zinc-400"
          }`}
        >
          <FiInfo className="h-4 w-4" />
          Help & contact
        </button>
      </footer>

      {/* TAX CHECKLIST MODAL */}
      {checklistCategory && (
        <TaxChecklistModal
          category={checklistCategory}
          categoryIndex={selectedCategoryIndex}
          taxYear={selectedTaxCase.taxYear}
          isDark={isDark}
          onClose={() => setChecklistCategory(null)}
          onUpload={uploadFromItem}
        />
      )}

      {/* ALL DOCUMENTS MODAL */}
      {overviewOpen && (
        <AllDocumentsModal
          categories={categories}
          taxYear={selectedTaxCase.taxYear}
          isDark={isDark}
          onClose={() => setOverviewOpen(false)}
          onUpload={uploadFromItem}
        />
      )}

      {/* UPLOAD MODAL */}
      {uploadOpen && (
        <UploadModal
          key={`${selectedTaxCase.id}:${uploadTarget?.categoryId || "none"}:${uploadTarget?.itemId || "none"}`}
          categories={categories}
          taxYear={selectedTaxCase.taxYear}
          initialTarget={uploadTarget}
          isDark={isDark}
          uploading={uploading}
          onClose={() => setUploadOpen(false)}
          onUploadFiles={handleUploadSubmit}
        />
      )}
    </div>
  );
};

export default DocumentContent;