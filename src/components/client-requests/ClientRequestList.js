import {
  CalendarDays,
  ChevronRight,
  FileText,
  MessageSquareText,
} from "lucide-react";

const formatDate = (value) => {
  if (!value) {
    return "Unknown date";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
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

const getPreviewText = (
  description
) => {
  if (!description) {
    return "";
  }

  const cleanText =
    description.replace(
      /\s+/g,
      " "
    );

  if (cleanText.length <= 180) {
    return cleanText;
  }

  return `${cleanText.slice(
    0,
    180
  )}...`;
};

const ClientRequestList = ({
  requests,
  loading,
  onView,
}) => {
  // --------------------------------------------------
  // LOADING STATE
  // --------------------------------------------------
  if (loading) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {Array.from(
            { length: 5 }
          ).map((_, index) => (
            <div
              key={index}
              className="animate-pulse px-4 py-5 sm:px-6"
            >
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-lg bg-gray-200 dark:bg-gray-800" />

                <div className="min-w-0 flex-1">
                  <div className="mb-3 h-4 w-24 rounded bg-gray-200 dark:bg-gray-800" />

                  <div className="mb-2 h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />

                  <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-800" />
                </div>

                <div className="hidden h-4 w-4 rounded bg-gray-200 dark:bg-gray-800 sm:block" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // EMPTY STATE
  // --------------------------------------------------
  if (!requests?.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          <MessageSquareText
            size={22}
          />
        </div>

        <h2 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
          No client requests
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
          You have not submitted any requests yet. Create a new request when you need to contact your company.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="divide-y divide-gray-100 dark:divide-gray-800">
        {requests.map(
          (request) => (
            <button
              key={request.id}
              type="button"
              onClick={() =>
                onView(request)
              }
              className="group block w-full px-4 py-5 text-left transition hover:bg-gray-50 focus:outline-none focus:bg-gray-50 dark:hover:bg-gray-800/50 dark:focus:bg-gray-800/50 sm:px-6"
            >
              <div className="flex items-start gap-4">
                {/* --------------------------------------------------
                    ICON
                -------------------------------------------------- */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FileText
                    size={19}
                  />
                </div>

                {/* --------------------------------------------------
                    CONTENT
                -------------------------------------------------- */}
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <CalendarDays
                        size={14}
                      />

                      <span>
                        {formatDate(
                          request.createdAt
                        )}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm font-medium leading-6 text-gray-900 dark:text-white">
                    {getPreviewText(
                      request.description
                    )}
                  </p>
                </div>

                {/* --------------------------------------------------
                    ARROW
                -------------------------------------------------- */}
                <div className="pt-2 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300">
                  <ChevronRight
                    size={18}
                  />
                </div>
              </div>
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default ClientRequestList;