import {
  FolderOpen,
  User,
  CalendarDays,
  MessageSquareText,
} from "lucide-react";

export const getNavItems = (role = "client") => {
  if (role === "admin") {
    return [
      { section: "Admin" },
      { label: "Dashboard", to: "/admin", icon: CalendarDays },
      { label: "Clients", to: "/admin/clients", icon: User },
      { label: "Companies", to: "/admin/companies", icon: FolderOpen },
    ];
  }

  if (role === "company") {
    return [
      { section: "Company" },
      { label: "Dashboard", to: "/company", icon: CalendarDays },
      { label: "Files", to: "/company/files", icon: FolderOpen },
      { label: "Messages", to: "/company/messages", icon: MessageSquareText },
    ];
  }

  return [];
};