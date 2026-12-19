import React from "react";
import { useAuth } from "../context/AuthContext";
import {
  FolderOpen,
  MessageSquareText,
  HardDrive,
  FileClock,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const StatCard = ({ label, value, icon: Icon }) => (
  <div className="border border-zinc-200 bg-white p-5">
    <div className="flex items-center justify-between">
      <div className="text-sm text-zinc-500">{label}</div>
      <div className="flex h-10 w-10 items-center justify-center border border-zinc-200 bg-[#fafafa]">
        <Icon className="h-4 w-4 text-zinc-700" />
      </div>
    </div>
    <div className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-900">
      {value}
    </div>
  </div>
);

const QuickLink = ({ to, title, text }) => (
  <Link
    to={to}
    className="group border border-zinc-200 bg-white p-4 transition hover:bg-zinc-50"
  >
    <div className="flex items-center justify-between">
      <div className="text-base font-semibold text-zinc-900">{title}</div>
      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-zinc-800" />
    </div>
    <div className="mt-2 text-sm leading-6 text-zinc-600">{text}</div>
  </Link>
);

const ActivityRow = ({ title, meta }) => (
  <div className="border border-zinc-200 bg-white p-4 transition hover:bg-zinc-50">
    <div className="text-sm font-semibold text-zinc-900">{title}</div>
    <div className="mt-1 text-sm text-zinc-500">{meta}</div>
  </div>
);

const CompanyDashboard = () => {
  const { user } = useAuth();

  const recent = [
    { title: "Quarterly_Report_Q1.pdf", meta: "4.2 MB · Today" },
    { title: "Payroll_March.xlsx", meta: "2.7 MB · Yesterday" },
    { title: "VAT_Summary.pdf", meta: "1.3 MB · Mar 15" },
  ];

  return (
    <div className="space-y-6">
      <div className="border border-zinc-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Company portal
            </div>
            <h1 className="mt-3 text-[40px] font-semibold leading-none tracking-[-0.03em] text-zinc-900">
              Dashboard
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600">
              Welcome back{user?.email ? `, ${user.email.split("@")[0]}` : ""}. Review your
              company files, open communication, and current workspace status.
            </p>
          </div>

          <div className="border border-zinc-200 bg-[#fafafa] px-4 py-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Workspace status
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-zinc-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Active
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Files" value="148" icon={FolderOpen} />
        <StatCard label="Open messages" value="6" icon={MessageSquareText} />
        <StatCard label="Storage used" value="1.9 GB" icon={HardDrive} />
        <StatCard label="Pending review" value="3" icon={FileClock} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <div className="border border-zinc-200 bg-white p-6">
            <div className="text-xl font-semibold text-zinc-900">Quick actions</div>
            <div className="mt-2 text-sm text-zinc-600">
              Fast access to the main company workflows.
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <QuickLink
                to="/company/files"
                title="Open files"
                text="View, upload, and manage company documents."
              />
              <QuickLink
                to="/company/messages"
                title="Open messages"
                text="Check communication and support updates."
              />
            </div>
          </div>

          <div className="border border-zinc-200 bg-white p-6">
            <div className="text-xl font-semibold text-zinc-900">Current overview</div>
            <div className="mt-2 text-sm text-zinc-600">
              Main information about the current workspace.
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="border border-zinc-200 bg-[#fafafa] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  Current period
                </div>
                <div className="mt-2 text-sm font-semibold text-zinc-900">Q1 2026</div>
              </div>

              <div className="border border-zinc-200 bg-[#fafafa] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  Last upload
                </div>
                <div className="mt-2 text-sm font-semibold text-zinc-900">Today</div>
              </div>

              <div className="border border-zinc-200 bg-[#fafafa] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  Company type
                </div>
                <div className="mt-2 text-sm font-semibold text-zinc-900">Business</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-zinc-200 bg-white p-6">
          <div className="text-xl font-semibold text-zinc-900">Recent activity</div>
          <div className="mt-2 text-sm text-zinc-600">
            Latest file activity in the workspace.
          </div>

          <div className="mt-6 space-y-3">
            {recent.map((item) => (
              <ActivityRow key={item.title} title={item.title} meta={item.meta} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;