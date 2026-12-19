import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Bell,
  User,
  LogOut,
  ChevronDown,
  Sun,
  Moon,
  Loader2,
  Check,
  Sparkles,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";

import {
  useClientTheme,
} from "../context/ClientThemeContext";

const defaultAvatar = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import SelectLanguage from "./SelectLanguage/SelectLanguage";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const formatNotificationTime = (
  value
) => {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return "";
  }

  const now = new Date();

  const difference =
    now.getTime() -
    date.getTime();

  const minute =
    60 * 1000;

  const hour =
    60 * minute;

  const day =
    24 * hour;

  if (
    difference <
    minute
  ) {
    return "Just now";
  }

  if (
    difference <
    hour
  ) {
    return `${Math.floor(
      difference / minute
    )}m ago`;
  }

  if (
    difference <
    day
  ) {
    return `${Math.floor(
      difference / hour
    )}h ago`;
  }

  if (
    difference <
    2 * day
  ) {
    return "Yesterday";
  }

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

const getNotificationTitle = (
  notification
) => {
  switch (
    notification?.type
  ) {
    case "CLIENT_REQUEST_CREATED":
      return "New client request";

    default:
      return "Notification";
  }
};

// --------------------------------------------------
// NAVBAR
// --------------------------------------------------

const Navbar = ({
  user,
  role = "client",
  enableThemeToggle = false,
}) => {
  const navigate =
    useNavigate();

  const {
    logout,
    getNotifications,
    markNotificationRead,
  } = useAuth();

  const {
    theme,
    setTheme,
  } = useClientTheme();

  const isClient =
    role === "client";

  const isCompany =
    role === "company";

  const canToggleTheme =
    isClient &&
    enableThemeToggle;

  const isDark =
    isClient &&
    theme === "dark";

  const [
    openNotif,
    setOpenNotif,
  ] = useState(false);

  const [
    openUser,
    setOpenUser,
  ] = useState(false);

  const [
    notifications,
    setNotifications,
  ] = useState([]);

  const [
    unreadCount,
    setUnreadCount,
  ] = useState(0);

  const [
    notificationsLoading,
    setNotificationsLoading,
  ] = useState(false);

  const notifRef =
    useRef(null);

  const userRef =
    useRef(null);

  // --------------------------------------------------
  // LOAD NOTIFICATIONS
  // --------------------------------------------------

  const loadNotifications =
    async () => {
      if (
        role === "admin"
      ) {
        return;
      }

      try {
        setNotificationsLoading(
          true
        );

        const [
          notificationResponse,
          unreadResponse,
        ] =
          await Promise.all([
            getNotifications({
              unreadOnly: false,
              page: 1,
              pageSize: 20,
            }),

            getNotifications({
              unreadOnly: true,
              page: 1,
              pageSize: 1,
            }),
          ]);

        setNotifications(
          Array.isArray(
            notificationResponse?.items
          )
            ? notificationResponse.items
            : []
        );

        setUnreadCount(
          Number(
            unreadResponse?.totalItems
          ) || 0
        );
      } catch {
        setNotifications([]);
        setUnreadCount(0);
      } finally {
        setNotificationsLoading(
          false
        );
      }
    };

  // --------------------------------------------------
  // LOAD ON LOGIN / ROLE CHANGE
  // --------------------------------------------------

  useEffect(() => {
    if (
      !user?.id ||
      role === "admin"
    ) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    loadNotifications();

    const interval =
      setInterval(
        () => {
          loadNotifications();
        },
        30000
      );

    return () =>
      clearInterval(
        interval
      );
  }, [
    user?.id,
    role,
  ]);

  // --------------------------------------------------
  // REFRESH WHEN OPENING NOTIFICATIONS
  // --------------------------------------------------

  useEffect(() => {
    if (
      openNotif &&
      user?.id &&
      role !== "admin"
    ) {
      loadNotifications();
    }
  }, [
    openNotif,
    user?.id,
    role,
  ]);

  // --------------------------------------------------
  // CLICK OUTSIDE
  // --------------------------------------------------

  useEffect(() => {
    const handleClickOutside = (
      event
    ) => {
      if (
        notifRef.current &&
        !notifRef.current.contains(
          event.target
        )
      ) {
        setOpenNotif(false);
      }

      if (
        userRef.current &&
        !userRef.current.contains(
          event.target
        )
      ) {
        setOpenUser(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  // --------------------------------------------------
  // CURRENT USER
  // --------------------------------------------------

  const currentUser = {
    name:
      user?.name ||
      "User",

    email:
      user?.email ||
      "portfolio@example.invalid",

    avatar:
      user?.avatar ||
      defaultAvatar,

    role:
      user?.role ||
      role,
  };

  // --------------------------------------------------
  // HOME
  // --------------------------------------------------

  const goHome = () => {
    if (
      currentUser.role ===
      "admin"
    ) {
      navigate("/admin");
    } else if (
      currentUser.role ===
      "company"
    ) {
      navigate("/company");
    } else {
      navigate("/");
    }
  };

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  // --------------------------------------------------
  // NOTIFICATION CLICK
  // --------------------------------------------------

  const handleNotificationClick =
    async (
      notification
    ) => {
      try {
        if (
          notification?.id &&
          !notification?.readAt
        ) {
          await markNotificationRead(
            notification.id
          );

          setNotifications(
            (current) =>
              current.map(
                (item) =>
                  item.id ===
                  notification.id
                    ? {
                        ...item,
                        readAt:
                          new Date().toISOString(),
                      }
                    : item
              )
          );

          setUnreadCount(
            (current) =>
              Math.max(
                0,
                current - 1
              )
          );
        }
      } catch {
        // Keep notification visible
        // if marking it as read fails.
      }
    };

  // --------------------------------------------------
  // MARK ALL VISIBLE NOTIFICATIONS
  // --------------------------------------------------

  const handleMarkAllRead =
    async () => {
      const unread =
        notifications.filter(
          (notification) =>
            !notification.readAt
        );

      if (!unread.length) {
        return;
      }

      try {
        await Promise.all(
          unread.map(
            (notification) =>
              markNotificationRead(
                notification.id
              )
          )
        );

        const now =
          new Date().toISOString();

        setNotifications(
          (current) =>
            current.map(
              (notification) =>
                notification.readAt
                  ? notification
                  : {
                      ...notification,
                      readAt: now,
                    }
            )
        );

        setUnreadCount(0);
      } catch {
        await loadNotifications();
      }
    };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <header
      className={`sticky top-0 z-40 w-full ${
        isDark
          ? "bg-[#0c0e12]/95"
          : "bg-white/95"
      } backdrop-blur-xl`}
    >
      {/* TOP ACCENT */}
    
      <div className="relative flex h-[74px] w-full items-center justify-between px-4 md:px-8">
        {/* LEFT */}
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={goHome}
            className="group relative flex items-center"
          >
            <div
              className={`absolute -inset-3 rounded-2xl opacity-0 blur-xl transition duration-500 group-hover:opacity-100 ${
                isDark
                  ? "bg-white/10"
                  : "bg-red-500/10"
              }`}
            />

            <img
              src={logo}
              alt="JV Treuhand"
              className={`relative h-10 w-auto object-contain transition duration-300 group-hover:scale-[1.02] ${
                isDark
                  ? "brightness-0 invert"
                  : ""
              }`}
            />
          </button>

          <div
            className={`hidden h-7 w-px md:block ${
              isDark
                ? "bg-zinc-800"
                : "bg-zinc-200"
            }`}
          />

          <div className="hidden md:block">
            <div
              className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                isDark
                  ? "text-zinc-600"
                  : "text-zinc-400"
              }`}
            >
              Client workspace
            </div>

            <div
              className={`mt-0.5 text-xs font-medium ${
                isDark
                  ? "text-zinc-400"
                  : "text-zinc-500"
              }`}
            >
              Secure document portal
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {/* LANGUAGE */}
          <div
            className={`mr-1 rounded-full px-1 py-1 transition ${
              isDark
                ? "hover:bg-white/[0.04]"
                : "hover:bg-zinc-100"
            }`}
          >
            <SelectLanguage
              variant="navbar"
            />
          </div>

          {/* THEME */}
          {canToggleTheme && (
            <button
              type="button"
              onClick={() =>
                setTheme(
                  isDark
                    ? "light"
                    : "dark"
                )
              }
              aria-label="Toggle theme"
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                isDark
                  ? "bg-white/[0.06] text-zinc-300 hover:bg-white/10"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              <span
                className={`absolute inset-0 rounded-full opacity-0 blur-md transition group-hover:opacity-100 ${
                  isDark
                    ? "bg-white/10"
                    : "bg-zinc-300"
                }`}
              />

              {isDark ? (
                <Sun className="relative h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45" />
              ) : (
                <Moon className="relative h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12" />
              )}
            </button>
          )}

          {/* NOTIFICATIONS */}
          <div
            className="relative"
            ref={notifRef}
          >
            <button
              type="button"
              onClick={() =>
                setOpenNotif(
                  (value) =>
                    !value
                )
              }
              aria-label="Notifications"
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                openNotif
                  ? isDark
                    ? "bg-white/10"
                    : "bg-zinc-100"
                  : isDark
                  ? "hover:bg-white/[0.06]"
                  : "hover:bg-zinc-100"
              }`}
            >
              <Bell
                className={`h-[19px] w-[19px] transition-transform duration-300 group-hover:-rotate-6 ${
                  isDark
                    ? "text-zinc-200"
                    : "text-zinc-700"
                }`}
              />

              {unreadCount >
                0 && (
                <>
                  <span
                    className={`absolute right-1 top-1 h-2.5 w-2.5 animate-pulse rounded-full ${
                      isDark
                        ? "bg-red-400"
                        : "bg-red-500"
                    }`}
                  />

                  <span className="absolute -right-1.5 -top-1 flex min-h-[17px] min-w-[17px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold leading-none text-white shadow-lg shadow-red-500/20">
                    {unreadCount >
                    99
                      ? "99+"
                      : unreadCount}
                  </span>
                </>
              )}
            </button>

            {openNotif && (
              <div
                className={`absolute right-0 mt-3 w-[380px] max-w-[calc(100vw-1.5rem)] origin-top-right overflow-hidden rounded-[24px] shadow-2xl shadow-black/10 ${
                  isDark
                    ? "bg-[#15181e] ring-1 ring-white/10"
                    : "bg-white ring-1 ring-zinc-200/80"
                }`}
              >
                {/* NOTIFICATION HEADER */}
                <div
                  className={`relative overflow-hidden px-5 pb-4 pt-5 ${
                    isDark
                      ? "bg-gradient-to-br from-white/[0.05] to-transparent"
                      : "bg-gradient-to-br from-zinc-50 to-white"
                  }`}
                >
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                          isDark
                            ? "bg-white/10 text-white"
                            : "bg-zinc-900 text-white"
                        }`}
                      >
                        <Bell className="h-4 w-4" />
                      </div>

                      <div>
                        <div
                          className={`text-sm font-bold ${
                            isDark
                              ? "text-white"
                              : "text-zinc-900"
                          }`}
                        >
                          Notifications
                        </div>

                        <div
                          className={`mt-0.5 text-xs ${
                            isDark
                              ? "text-zinc-500"
                              : "text-zinc-500"
                          }`}
                        >
                          Your latest updates
                        </div>
                      </div>
                    </div>

                    {unreadCount >
                      0 && (
                      <button
                        type="button"
                        onClick={
                          handleMarkAllRead
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                          isDark
                            ? "bg-white/10 text-zinc-200 hover:bg-white/15"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                        Mark all
                      </button>
                    )}
                  </div>

                  {unreadCount >
                    0 && (
                    <div
                      className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        isDark
                          ? "bg-red-500/10 text-red-300"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {unreadCount} unread
                    </div>
                  )}
                </div>

                {/* BODY */}
                <div className="max-h-[360px] overflow-auto">
                  {notificationsLoading ? (
                    <div className="flex flex-col items-center justify-center px-5 py-12">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${
                          isDark
                            ? "bg-white/[0.05]"
                            : "bg-zinc-100"
                        }`}
                      >
                        <Loader2
                          className={`h-5 w-5 animate-spin ${
                            isDark
                              ? "text-zinc-400"
                              : "text-zinc-500"
                          }`}
                        />
                      </div>

                      <span
                        className={`mt-3 text-xs ${
                          isDark
                            ? "text-zinc-500"
                            : "text-zinc-500"
                        }`}
                      >
                        Loading notifications...
                      </span>
                    </div>
                  ) : notifications.length >
                    0 ? (
                    notifications.map(
                      (
                        notification
                      ) => {
                        const isUnread =
                          !notification.readAt;

                        return (
                          <button
                            key={
                              notification.id
                            }
                            type="button"
                            onClick={() =>
                              handleNotificationClick(
                                notification
                              )
                            }
                            className={`group relative w-full px-5 py-4 text-left transition-all duration-200 ${
                              isDark
                                ? "hover:bg-white/[0.04]"
                                : "hover:bg-zinc-50"
                            }`}
                          >
                            {isUnread && (
                              <span
                                className={`absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full ${
                                  isDark
                                    ? "bg-red-400"
                                    : "bg-red-500"
                                }`}
                              />
                            )}

                            <div className="flex items-start gap-3.5">
                              <div
                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                  isUnread
                                    ? isDark
                                      ? "bg-red-500/10 text-red-300"
                                      : "bg-red-50 text-red-500"
                                    : isDark
                                    ? "bg-white/[0.05] text-zinc-500"
                                    : "bg-zinc-100 text-zinc-400"
                                }`}
                              >
                                <Bell className="h-4 w-4" />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                  <div
                                    className={`text-sm font-semibold ${
                                      isDark
                                        ? "text-white"
                                        : "text-zinc-900"
                                    }`}
                                  >
                                    {getNotificationTitle(
                                      notification
                                    )}
                                  </div>

                                  <div
                                    className={`shrink-0 text-[10px] font-medium ${
                                      isDark
                                        ? "text-zinc-600"
                                        : "text-zinc-400"
                                    }`}
                                  >
                                    {formatNotificationTime(
                                      notification.createdAt
                                    )}
                                  </div>
                                </div>

                                <div
                                  className={`mt-1.5 line-clamp-2 text-xs leading-5 ${
                                    isDark
                                      ? "text-zinc-400"
                                      : "text-zinc-600"
                                  }`}
                                >
                                  {
                                    notification.message
                                  }
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      }
                    )
                  ) : (
                    <div className="px-5 py-12 text-center">
                      <div
                        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
                          isDark
                            ? "bg-white/[0.04]"
                            : "bg-zinc-100"
                        }`}
                      >
                        <Bell
                          className={`h-5 w-5 ${
                            isDark
                              ? "text-zinc-600"
                              : "text-zinc-400"
                          }`}
                        />
                      </div>

                      <div
                        className={`mt-4 text-sm font-semibold ${
                          isDark
                            ? "text-zinc-300"
                            : "text-zinc-700"
                        }`}
                      >
                        No notifications
                      </div>

                      <div
                        className={`mt-1 text-xs ${
                          isDark
                            ? "text-zinc-600"
                            : "text-zinc-400"
                        }`}
                      >
                        You're all caught up.
                      </div>
                    </div>
                  )}
                </div>

                {/* FOOTER */}
                <div
                  className={`px-5 py-3 ${
                    isDark
                      ? "bg-black/10"
                      : "bg-zinc-50/80"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center gap-1.5 text-[10px] ${
                      isDark
                        ? "text-zinc-600"
                        : "text-zinc-400"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    Notifications refresh automatically
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* USER */}
          <div
            className="relative ml-1"
            ref={userRef}
          >
            <button
              type="button"
              onClick={() =>
                setOpenUser(
                  (value) =>
                    !value
                )
              }
              className={`group flex items-center gap-2 rounded-full p-1 transition-all duration-300 ${
                openUser
                  ? isDark
                    ? "bg-white/[0.08]"
                    : "bg-zinc-100"
                  : isDark
                  ? "hover:bg-white/[0.05]"
                  : "hover:bg-zinc-100"
              }`}
            >
              <div className="relative">
                <img
                  src={
                    currentUser.avatar
                  }
                  alt="avatar"
                  onError={(
                    event
                  ) =>
                    (event.currentTarget.src =
                      defaultAvatar)
                  }
                  className={`h-9 w-9 rounded-full object-cover transition duration-300 group-hover:scale-105 ${
                    isDark
                      ? "ring-2 ring-white/10"
                      : "ring-2 ring-zinc-100"
                  }`}
                />

                <span
                  className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ${
                    isDark
                      ? "bg-emerald-400 ring-[#0c0e12]"
                      : "bg-emerald-500 ring-white"
                  }`}
                />
              </div>

              <div className="hidden max-w-[150px] text-left lg:block">
                <div
                  className={`truncate text-xs font-bold leading-4 ${
                    isDark
                      ? "text-white"
                      : "text-zinc-900"
                  }`}
                >
                  {currentUser.name ||
                    currentUser.email.split(
                      "@"
                    )[0]}
                </div>

                <div
                  className={`truncate text-[10px] leading-4 ${
                    isDark
                      ? "text-zinc-500"
                      : "text-zinc-500"
                  }`}
                >
                  {currentUser.email}
                </div>
              </div>

              <ChevronDown
                className={`mr-1 hidden h-3.5 w-3.5 transition-transform duration-300 sm:block ${
                  openUser
                    ? "rotate-180"
                    : ""
                } ${
                  isDark
                    ? "text-zinc-500"
                    : "text-zinc-400"
                }`}
              />
            </button>

            {openUser && (
              <div
                className={`absolute right-0 mt-3 w-64 origin-top-right overflow-hidden rounded-[22px] shadow-2xl shadow-black/10 ${
                  isDark
                    ? "bg-[#15181e] ring-1 ring-white/10"
                    : "bg-white ring-1 ring-zinc-200/80"
                }`}
              >
                {/* USER PROFILE HEADER */}
                <div
                  className={`relative overflow-hidden px-5 py-5 ${
                    isDark
                      ? "bg-gradient-to-br from-white/[0.05] to-transparent"
                      : "bg-gradient-to-br from-zinc-50 to-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        currentUser.avatar
                      }
                      alt="avatar"
                      onError={(
                        event
                      ) =>
                        (event.currentTarget.src =
                          defaultAvatar)
                      }
                      className="h-11 w-11 rounded-full object-cover ring-2 ring-white/10"
                    />

                    <div className="min-w-0">
                      <div
                        className={`truncate text-sm font-bold ${
                          isDark
                            ? "text-white"
                            : "text-zinc-900"
                        }`}
                      >
                        {currentUser.name ||
                          currentUser.email.split(
                            "@"
                          )[0]}
                      </div>

                      <div
                        className={`mt-0.5 truncate text-xs ${
                          isDark
                            ? "text-zinc-500"
                            : "text-zinc-500"
                        }`}
                      >
                        {currentUser.email}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PROFILE */}
                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenUser(
                        false
                      );

                      navigate(
                        "/profile"
                      );
                    }}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                      isDark
                        ? "hover:bg-white/[0.05]"
                        : "hover:bg-zinc-50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-white/[0.06] text-zinc-300"
                          : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      <User className="h-4 w-4" />
                    </span>

                    <span className="flex-1">
                      <span
                        className={`block text-sm font-semibold ${
                          isDark
                            ? "text-zinc-100"
                            : "text-zinc-800"
                        }`}
                      >
                        Profile
                      </span>

                      <span
                        className={`mt-0.5 block text-[10px] ${
                          isDark
                            ? "text-zinc-600"
                            : "text-zinc-400"
                        }`}
                      >
                        Manage your account
                      </span>
                    </span>

                    <ChevronDown
                      className={`h-3.5 w-3.5 -rotate-90 ${
                        isDark
                          ? "text-zinc-600"
                          : "text-zinc-400"
                      }`}
                    />
                  </button>

                  <div
                    className={`my-1 h-px ${
                      isDark
                        ? "bg-white/[0.06]"
                        : "bg-zinc-100"
                    }`}
                  />

                  {/* LOGOUT */}
                  <button
                    type="button"
                    onClick={onLogout}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                      isDark
                        ? "hover:bg-red-500/[0.08]"
                        : "hover:bg-red-50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-red-500/10 text-red-400"
                          : "bg-red-50 text-red-500"
                      }`}
                    >
                      <LogOut className="h-4 w-4" />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-red-500">
                        Logout
                      </span>

                      <span
                        className={`mt-0.5 block text-[10px] ${
                          isDark
                            ? "text-zinc-600"
                            : "text-zinc-400"
                        }`}
                      >
                        Sign out of your account
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
      </div>
        <div
        className={`h-[2px] w-full ${
          isDark
            ? "bg-gradient-to-r from-transparent via-white/30 to-transparent"
            : "bg-gradient-to-r from-transparent via-red-500/50 to-transparent"
        }`}
      />

    </header>
  );
};

export default Navbar;