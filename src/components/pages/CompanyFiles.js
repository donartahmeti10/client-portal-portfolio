import { Construction, FileText } from "lucide-react";
import { useClientTheme } from "../../context/ClientThemeContext";

export default function CompanyFiles() {
  const { theme } = useClientTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen p-6 ${
        isDark
          ? "bg-[#0f1115]"
          : "bg-[#f6f7f9]"
      }`}
    >
      <div
        className={`min-h-[calc(100vh-3rem)] rounded-2xl border ${
          isDark
            ? "border-zinc-800 bg-[#111318]"
            : "border-[#e5e7eb] bg-white"
        }`}
      >
        <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center p-8">
          <div className="w-full max-w-[560px] text-center">

            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border ${
                isDark
                  ? "border-zinc-800 bg-[#161922]"
                  : "border-[#e5e7eb] bg-[#fafafa]"
              }`}
            >
              <Construction
                className={`h-7 w-7 ${
                  isDark
                    ? "text-zinc-300"
                    : "text-[#374151]"
                }`}
              />
            </div>

            <div
              className={`mt-6 text-xs font-semibold uppercase tracking-[0.14em] ${
                isDark
                  ? "text-zinc-500"
                  : "text-[#9ca3af]"
              }`}
            >
              Company workspace
            </div>

            <h1
              className={`mt-3 text-[40px] font-semibold tracking-[-0.03em] ${
                isDark
                  ? "text-white"
                  : "text-[#111827]"
              }`}
            >
              Under construction
            </h1>

            <p
              className={`mx-auto mt-4 max-w-[500px] text-base leading-7 ${
                isDark
                  ? "text-zinc-400"
                  : "text-[#6b7280]"
              }`}
            >
              Company document management is planned
              for Phase 2 and is not available yet.
              This workspace will later support
              company files and document workflows.
            </p>

            <div
              className={`mx-auto mt-8 flex max-w-[420px] items-center gap-4 rounded-2xl border p-4 text-left ${
                isDark
                  ? "border-zinc-800 bg-[#161922]"
                  : "border-[#e5e7eb] bg-[#fafafa]"
              }`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? "bg-[#111318]"
                    : "bg-white"
                }`}
              >
                <FileText
                  className={`h-5 w-5 ${
                    isDark
                      ? "text-zinc-400"
                      : "text-[#6b7280]"
                  }`}
                />
              </div>

              <div>
                <div
                  className={`text-sm font-semibold ${
                    isDark
                      ? "text-white"
                      : "text-[#111827]"
                  }`}
                >
                  Document management
                </div>

                <div
                  className={`mt-1 text-sm ${
                    isDark
                      ? "text-zinc-500"
                      : "text-[#9ca3af]"
                  }`}
                >
                  Planned for Phase 2
                </div>
              </div>
            </div>

            <div
              className={`mt-6 inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${
                isDark
                  ? "border-zinc-700 bg-[#161922] text-zinc-300"
                  : "border-[#e5e7eb] bg-[#fafafa] text-[#6b7280]"
              }`}
            >
              Coming in Phase 2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}