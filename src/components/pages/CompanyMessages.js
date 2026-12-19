import React from "react";
import { MessageSquareText, Clock3, CircleAlert } from "lucide-react";

const MessageCard = ({ title, meta, status }) => (
  <div className="border border-zinc-200 bg-white p-4">
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="text-sm font-semibold text-zinc-900">{title}</div>
        <div className="mt-1 text-sm text-zinc-600">{meta}</div>
      </div>
      <div className="text-xs font-medium text-zinc-500">{status}</div>
    </div>
  </div>
);

export default function CompanyMessages() {
  return (
    <div className="space-y-6">
      <div className="border border-zinc-200 bg-white p-6 md:p-8">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          Company communication
        </div>
        <h1 className="mt-3 text-[36px] font-semibold tracking-[-0.03em] text-zinc-900">
          Messages
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600">
          Review communication threads, company-related updates, and support requests.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="border border-zinc-200 bg-white p-6">
          <div className="text-xl font-semibold text-zinc-900">Recent threads</div>
          <div className="mt-2 text-sm text-zinc-600">
            Latest company message activity.
          </div>

          <div className="mt-6 space-y-3">
            <MessageCard
              title="Document clarification request"
              meta="A request for additional financial supporting documents."
              status="Open"
            />
            <MessageCard
              title="Quarterly review follow-up"
              meta="Feedback on uploaded Q1 materials and pending confirmations."
              status="Pending"
            />
            <MessageCard
              title="Portal update"
              meta="Administrative note regarding company workspace settings."
              status="Closed"
            />
          </div>
        </div>

        <div className="border border-zinc-200 bg-white p-6">
          <div className="text-xl font-semibold text-zinc-900">Overview</div>
          <div className="mt-2 text-sm text-zinc-600">
            Communication status summary.
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3 text-sm text-zinc-700">
              <Clock3 className="h-4 w-4 text-zinc-500" />
              3 open conversations
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-700">
              <MessageSquareText className="h-4 w-4 text-zinc-500" />
              12 total threads
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-700">
              <CircleAlert className="h-4 w-4 text-zinc-500" />
              1 requires urgent reply
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}