import React, {
  useMemo,
  useState,
} from "react";

import { NavLink } from "react-router-dom";

import {
  X,
  Menu,
  ChevronRight,
  ChevronDown,
  Folder,
  FileText,
  Image as ImageIcon,
  Plus,
  MessageSquareText,
} from "lucide-react";

import {
  getNavItems,
} from "./navigation/navConfig";

import {
  useClientTheme,
} from "../context/ClientThemeContext";

const FileTreeItem = ({
  file,
  year,
  activeFile,
  onFileSelect,
  isDark,
}) => {
  const isActive =
    activeFile?.id === file.id;

  const Icon =
    file.type === "pdf"
      ? FileText
      : ImageIcon;

  return (
    <button
      type="button"
      onClick={() =>
        onFileSelect(
          file,
          year
        )
      }
      className={`ml-8 flex w-[calc(100%-2rem)] items-center gap-3 px-3 py-2 text-left text-sm transition ${
        isActive
          ? isDark
            ? "bg-[#1e2430] text-white"
            : "bg-[#eef2f7] text-[#111827]"
          : isDark
          ? "text-zinc-300 hover:bg-[#171b22]"
          : "text-[#4b5563] hover:bg-[#f8fafc]"
      }`}
    >
      <Icon
        className={`h-4 w-4 ${
          isDark
            ? "text-zinc-400"
            : "text-[#6b7280]"
        }`}
      />

      <span className="truncate">
        {file.name}
      </span>
    </button>
  );
};

const CategoryRow = ({
  category,
  year,
  activeFile,
  onFileSelect,
  onAddFiles,
  isDark,
  openCategories,
  toggleCategory,
}) => {
  const isOpen =
    !!openCategories[
      `${year}-${category.id}`
    ];

  return (
    <div
      className={`${
        isDark
          ? "bg-[#0f1115]"
          : "bg-[#fcfcfd]"
      }`}
    >
      <button
        type="button"
        onClick={() =>
          toggleCategory(
            year,
            category.id
          )
        }
        className={`flex w-full items-center justify-between px-4 py-2.5 text-left ${
          isDark
            ? "hover:bg-[#171b22]"
            : "hover:bg-[#f5f7fb]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-sm">
            {category.icon}
          </span>

          <span
            className={`truncate text-sm font-medium ${
              isDark
                ? "text-zinc-200"
                : "text-[#111827]"
            }`}
          >
            {category.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`text-xs ${
              isDark
                ? "text-zinc-500"
                : "text-[#9ca3af]"
            }`}
          >
            {category.files?.length ||
              0}
          </span>

          {isOpen ? (
            <ChevronDown
              className={`h-4 w-4 ${
                isDark
                  ? "text-zinc-500"
                  : "text-[#9ca3af]"
              }`}
            />
          ) : (
            <ChevronRight
              className={`h-4 w-4 ${
                isDark
                  ? "text-zinc-500"
                  : "text-[#9ca3af]"
              }`}
            />
          )}
        </div>
      </button>

      {isOpen && (
        <div
          className={`border-t ${
            isDark
              ? "border-zinc-800"
              : "border-[#e5e7eb]"
          }`}
        >
          {category.files?.length >
          0 ? (
            <div className="py-1">
              {category.files.map(
                (file) => (
                  <FileTreeItem
                    key={file.id}
                    file={file}
                    year={year}
                    activeFile={
                      activeFile
                    }
                    onFileSelect={
                      onFileSelect
                    }
                    isDark={isDark}
                  />
                )
              )}
            </div>
          ) : (
            <div
              className={`px-4 py-3 ${
                isDark
                  ? "text-zinc-400"
                  : "text-[#6b7280]"
              }`}
            >
              <div className="ml-8 text-xs">
                No files in this
                category
              </div>

              <button
                type="button"
                onClick={() =>
                  onAddFiles?.(
                    year,
                    category.id
                  )
                }
                className={`mt-2 ml-8 inline-flex items-center gap-2 border px-2 py-1 text-xs ${
                  isDark
                    ? "border-zinc-700 bg-[#161922] text-white hover:bg-[#1b2029]"
                    : "border-[#d1d5db] bg-white text-[#111827] hover:bg-[#f9fafb]"
                }`}
              >
                <Plus className="h-3 w-3" />

                Add
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const SidebarLink = ({
  item,
  onClick,
  isDark,
}) => {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition ${
          isActive
            ? isDark
              ? "bg-[#1e2430] text-white"
              : "bg-[#f3f4f6] text-[#111827]"
            : isDark
            ? "text-zinc-300 hover:bg-[#171b22] hover:text-white"
            : "text-[#4b5563] hover:bg-[#f9fafb] hover:text-[#111827]"
        } ${
          item.disabled
            ? "pointer-events-none opacity-50"
            : ""
        }`
      }
    >
      {Icon ? (
        <Icon
          className={`h-4 w-4 ${
            isDark
              ? "text-zinc-400"
              : "text-[#6b7280]"
          }`}
        />
      ) : null}

      <span className="truncate">
        {item.label}
      </span>
    </NavLink>
  );
};

const Sidebar = ({
  role = "client",
  yearsData = [],
  selectedYear,
  activeFile,
  onYearSelect,
  onFileSelect,
  onAddFiles,
}) => {
  const navItems = useMemo(
    () =>
      getNavItems(role),
    [role]
  );

  const [
    mobileOpen,
    setMobileOpen,
  ] = useState(false);

  const [
    openYears,
    setOpenYears,
  ] = useState({
    2025: true,
    2024: false,
  });

  const [
    openCategories,
    setOpenCategories,
  ] = useState({
    "2025-personal": true,
    "2025-income": true,
    "2025-bank": false,
    "2025-housing": false,
    "2025-health": false,
    "2025-work": false,
    "2025-family": false,
    "2025-debts": false,
    "2025-donations": false,
    "2025-other": false,
    "2025-done": false,
  });

  const {
    theme,
  } = useClientTheme();

  const isDark =
    role === "client" &&
    theme === "dark";

  const toggleYear = (
    year
  ) => {
    setOpenYears((prev) => ({
      ...prev,
      [year]:
        !prev[year],
    }));

    onYearSelect?.(year);
  };

  const toggleCategory = (
    year,
    categoryId
  ) => {
    const key = `${year}-${categoryId}`;

    setOpenCategories(
      (prev) => ({
        ...prev,
        [key]:
          !prev[key],
      })
    );
  };

  const content = (
    <div
      className={`flex h-full flex-col ${
        isDark
          ? "bg-[#111318]"
          : "bg-white"
      }`}
    >
      {/* --------------------------------------------------
          MOBILE HEADER
      -------------------------------------------------- */}
      <div
        className={`flex items-center justify-between border-b px-5 py-4 lg:hidden ${
          isDark
            ? "border-zinc-800"
            : "border-[#e5e7eb]"
        }`}
      >
        <div
          className={`text-sm font-semibold ${
            isDark
              ? "text-white"
              : "text-[#111827]"
          }`}
        >
          Navigation
        </div>

        <button
          className={`p-2 ${
            isDark
              ? "text-zinc-400"
              : "text-[#6b7280]"
          }`}
          onClick={() =>
            setMobileOpen(false)
          }
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {role === "client" ? (
        <div className="flex-1 px-4 py-4">
          {/* --------------------------------------------------
              CLIENT REQUESTS
          -------------------------------------------------- */}
          <div className="mb-4">
            <NavLink
              to="/client-requests"
              onClick={() =>
                setMobileOpen(false)
              }
              className={({ isActive }) =>
                `flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? isDark
                      ? "bg-[#1e2430] text-white"
                      : "bg-[#f3f4f6] text-[#111827]"
                    : isDark
                    ? "text-zinc-300 hover:bg-[#171b22] hover:text-white"
                    : "text-[#4b5563] hover:bg-[#f9fafb] hover:text-[#111827]"
                }`
              }
            >
              <MessageSquareText
                className={`h-4 w-4 ${
                  isDark
                    ? "text-zinc-400"
                    : "text-[#6b7280]"
                }`}
              />

              <span>
                Client Requests
              </span>
            </NavLink>
          </div>

          {/* --------------------------------------------------
              TAX YEARS
          -------------------------------------------------- */}
          <div
            className={`mb-3 px-2 text-xs font-semibold uppercase tracking-[0.08em] ${
              isDark
                ? "text-zinc-500"
                : "text-[#9ca3af]"
            }`}
          >
            Steuerjahre
          </div>

          <div className="space-y-2">
            {yearsData.map(
              (yearItem) => {
                const isOpen =
                  !!openYears[
                    yearItem.year
                  ];

                const isSelected =
                  selectedYear ===
                  yearItem.year;

                const totalFiles =
                  yearItem.categories?.reduce(
                    (
                      sum,
                      category
                    ) =>
                      sum +
                      (category
                        .files
                        ?.length ||
                        0),
                    0
                  ) || 0;

                return (
                  <div
                    key={
                      yearItem.year
                    }
                    className={`border ${
                      isDark
                        ? "border-zinc-800 bg-[#111318]"
                        : "border-[#e5e7eb] bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        toggleYear(
                          yearItem.year
                        )
                      }
                      className={`flex w-full items-center justify-between px-4 py-3 text-left ${
                        isSelected
                          ? isDark
                            ? "bg-[#171b22]"
                            : "bg-[#f9fafb]"
                          : isDark
                          ? "hover:bg-[#171b22]"
                          : "hover:bg-[#fafafa]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Folder
                          className={`h-4 w-4 ${
                            isDark
                              ? "text-zinc-400"
                              : "text-[#6b7280]"
                          }`}
                        />

                        <div>
                          <div
                            className={`text-sm font-semibold ${
                              isDark
                                ? "text-white"
                                : "text-[#111827]"
                            }`}
                          >
                            Steuererklärung{" "}
                            {
                              yearItem.year
                            }
                          </div>

                          <div
                            className={`text-xs ${
                              isDark
                                ? "text-zinc-500"
                                : "text-[#9ca3af]"
                            }`}
                          >
                            {totalFiles >
                            0
                              ? `${totalFiles} files`
                              : "No files"}
                          </div>
                        </div>
                      </div>

                      {isOpen ? (
                        <ChevronDown
                          className={`h-4 w-4 ${
                            isDark
                              ? "text-zinc-500"
                              : "text-[#9ca3af]"
                          }`}
                        />
                      ) : (
                        <ChevronRight
                          className={`h-4 w-4 ${
                            isDark
                              ? "text-zinc-500"
                              : "text-[#9ca3af]"
                          }`}
                        />
                      )}
                    </button>

                    {isOpen && (
                      <div
                        className={`border-t ${
                          isDark
                            ? "border-zinc-800 bg-[#0f1115]"
                            : "border-[#e5e7eb] bg-[#fcfcfd]"
                        }`}
                      >
                        {yearItem.categories?.map(
                          (
                            category
                          ) => (
                            <CategoryRow
                              key={`${yearItem.year}-${category.id}`}
                              category={
                                category
                              }
                              year={
                                yearItem.year
                              }
                              activeFile={
                                activeFile
                              }
                              onFileSelect={
                                onFileSelect
                              }
                              onAddFiles={
                                onAddFiles
                              }
                              isDark={
                                isDark
                              }
                              openCategories={
                                openCategories
                              }
                              toggleCategory={
                                toggleCategory
                              }
                            />
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 px-4 py-4">
          <div className="space-y-1">
            {navItems.map(
              (item, idx) =>
                item.section ? (
                  <div
                    key={`${item.section}-${idx}`}
                    className={`px-3 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.08em] ${
                      isDark
                        ? "text-zinc-500"
                        : "text-[#9ca3af]"
                    }`}
                  >
                    {item.section}
                  </div>
                ) : (
                  <SidebarLink
                    key={item.to}
                    item={item}
                    onClick={() =>
                      setMobileOpen(
                        false
                      )
                    }
                    isDark={
                      isDark
                    }
                  />
                )
              
            )}
          </div>
        </div>
      )}

      {/* --------------------------------------------------
          FOOTER
      -------------------------------------------------- */}
      <div
        className={`border-t px-5 py-4 text-xs ${
          isDark
            ? "border-zinc-800 text-zinc-500"
            : "border-[#e5e7eb] text-[#9ca3af]"
        }`}
      >
        © 2026 JV Treuhand GmbH
      </div>
    </div>
  );

  return (
    <>
      {/* --------------------------------------------------
          MOBILE MENU BUTTON
      -------------------------------------------------- */}
      <button
        className={`fixed left-4 top-4 z-40 border p-2 lg:hidden ${
          isDark
            ? "border-zinc-700 bg-[#161922]"
            : "border-[#d1d5db] bg-white"
        }`}
        onClick={() =>
          setMobileOpen(true)
        }
      >
        <Menu
          className={`h-5 w-5 ${
            isDark
              ? "text-zinc-200"
              : "text-[#374151]"
          }`}
        />
      </button>

      {/* --------------------------------------------------
          DESKTOP SIDEBAR
      -------------------------------------------------- */}
      <aside
        className={`hidden min-h-screen w-[300px] shrink-0 border-r lg:sticky lg:top-0 lg:block lg:h-screen ${
          isDark
            ? "border-zinc-800 bg-[#111318]"
            : "border-[#e5e7eb] bg-white"
        }`}
      >
        {content}
      </aside>

      {/* --------------------------------------------------
          MOBILE SIDEBAR
      -------------------------------------------------- */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() =>
              setMobileOpen(false)
            }
          />

          <div
            className={`absolute bottom-0 left-0 top-0 w-[300px] ${
              isDark
                ? "bg-[#111318]"
                : "bg-white"
            }`}
          >
            {content}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;