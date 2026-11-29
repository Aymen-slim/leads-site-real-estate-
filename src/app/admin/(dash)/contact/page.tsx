"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { LeadRow, LeadStatus } from "@/lib/leadsQuery";
import { DownloadCsvIcon, RefreshIcon, TrashIcon } from "@/components/AdminIcons";

interface LeadsApiResponse {
  configured: boolean;
  leads: LeadRow[];
  total: number;
  page: number;
  limit: number;
}

const STATUS_BADGE: Record<LeadStatus, string> = {
  new: "bg-[#EAF4EF] border-[#B6DCC8] text-[#14533C]",
  contacted: "bg-[#FEF6E2] border-[#ECD8A4] text-[#7A4E00]",
  won: "bg-[#0F291E] border-[#0F291E] text-[#FFFFFF]",
  lost: "bg-[#F3F5F4] border-[#DCE2DE] text-[#6B7D73]",
};

function ContactMessagesInner() {
  const sp = useSearchParams();

  const range = sp.get("range") || "30d";
  const rangeFrom = sp.get("from") || "";
  const rangeTo = sp.get("to") || "";

  const [status, setStatus] = useState("");
  const [searchText, setSearchText] = useState("");
  const [useAllDates, setUseAllDates] = useState(false);
  const [page, setPage] = useState(1);

  const [data, setData] = useState<LeadsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusNotice, setStatusNotice] = useState("");
  const [activeMsg, setActiveMsg] = useState<LeadRow | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<LeadRow | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  const filterQs = useMemo(() => {
    const p = new URLSearchParams();
    p.set("kind", "contact");
    p.set("range", useAllDates ? "all" : range);
    if (!useAllDates && range === "custom" && rangeFrom && rangeTo) {
      p.set("from", rangeFrom);
      p.set("to", rangeTo);
    }
    if (status) p.set("status", status);
    if (searchText.trim()) p.set("q", searchText.trim());
    return p.toString();
  }, [useAllDates, range, rangeFrom, rangeTo, status, searchText]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/leads?${filterQs}&page=${page}&limit=50`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      setData((await res.json()) as LeadsApiResponse);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load contact messages");
    } finally {
      setLoading(false);
    }
  }, [filterQs, page]);

  useEffect(() => {
    void load();
  }, [load]);

  const resetFilters = () => {
    setStatus("");
    setSearchText("");
    setUseAllDates(false);
    setPage(1);
  };

  const updateStatus = async (id: string, nextStatus: LeadStatus) => {
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    });
    if (res.ok) {
      setData((prev) =>
        prev
          ? {
              ...prev,
              leads: prev.leads.map((l) => (l.id === id ? { ...l, status: nextStatus } : l)),
            }
          : prev
      );
      if (activeMsg?.id === id) setActiveMsg({ ...activeMsg, status: nextStatus });
    }
  };

  const saveNotes = async () => {
    if (!activeMsg) return;
    setSavingNote(true);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: activeMsg.id, notes: notesDraft }),
      });
      if (res.ok) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                leads: prev.leads.map((l) =>
                  l.id === activeMsg.id ? { ...l, notes: notesDraft } : l
                ),
              }
            : prev
        );
        setActiveMsg({ ...activeMsg, notes: notesDraft });
      }
    } finally {
      setSavingNote(false);
    }
  };

  const requestDelete = (item: LeadRow) => {
    setError("");
    setPendingDelete(item);
    const dialog = deleteDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.returnValue = "";
      dialog.showModal();
    }
  };

  const executeDelete = async (item: LeadRow) => {
    setDeletingId(item.id);
    setError("");
    setStatusNotice("");
    try {
      const res = await fetch(`/api/admin/leads?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || `Error ${res.status}`);
      }

      let remainingOnPage = 0;
      setData((prev) => {
        if (!prev) return prev;
        const nextLeads = prev.leads.filter((l) => l.id !== item.id);
        remainingOnPage = nextLeads.length;
        return {
          ...prev,
          leads: nextLeads,
          total: Math.max(0, prev.total - 1),
        };
      });
      if (activeMsg?.id === item.id) setActiveMsg(null);
      setStatusNotice(`Deleted message from "${item.name}".`);
      if (remainingOnPage === 0 && page > 1) {
        setPage((p) => Math.max(1, p - 1));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete message");
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteDialogClose = () => {
    const dialog = deleteDialogRef.current;
    const choice = dialog?.returnValue ?? "";
    if (dialog) dialog.returnValue = "";
    const target = pendingDelete;
    setPendingDelete(null);
    if (choice === "delete" && target) {
      void executeDelete(target);
    }
  };

  const detailStr = (l: LeadRow, key: string): string => {
    const val = l.details?.[key];
    return typeof val === "string" ? val : "";
  };

  const formatTs = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Oslo",
      year: "2-digit",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[30px] sm:text-[34px] font-semibold tracking-tight leading-tight text-[#0F291E]">
            Contact Messages
          </h1>
          <p className="text-[14px] text-[#5B7065] mt-0.5">
            Inquiries submitted from the{" "}
            <code className="font-mono text-[12px] bg-[#EEF2EF] px-1.5 py-0.5 rounded">/kontakt</code>{" "}
            form, kept separate from seller funnel leads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="h-10 px-3.5 rounded-full bg-[#FFFFFF] border border-[#D8E2DC] hover:bg-[#EAF4EF] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshIcon className={`w-3.5 h-3.5 text-[#147A53] ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <a
            href={`/api/admin/leads/export?${filterQs}`}
            className="h-10 px-5 rounded-full bg-[#147A53] hover:bg-[#0D5E3F] text-[#FFFFFF] text-[13px] font-semibold inline-flex items-center gap-2 transition-colors shadow-xs"
          >
            <DownloadCsvIcon className="w-4 h-4" />
            <span>Download CSV ({data?.total ?? 0})</span>
          </a>
        </div>
      </div>

      {/* Filters */}
      <section className="bg-[#FFFFFF] border border-[#E2E8E4] rounded-2xl p-5 shadow-[0_1px_2px_rgba(15,41,30,0.03),0_8px_24px_rgba(15,41,30,0.03)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[14px] font-semibold text-[#0F291E]">Filter Messages</h2>
          <div className="flex items-center gap-4 text-[13px]">
            <label className="inline-flex items-center gap-2 cursor-pointer text-[#4B5F55]">
              <input
                type="checkbox"
                checked={useAllDates}
                onChange={(e) => {
                  setPage(1);
                  setUseAllDates(e.target.checked);
                }}
                className="accent-[#147A53] w-4 h-4"
              />
              <span>All dates</span>
            </label>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#147A53] hover:text-[#0F291E] font-semibold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="c-search" className="block text-[12px] font-semibold text-[#5B7065] mb-1">
              Search name, email or phone
            </label>
            <input
              id="c-search"
              type="search"
              value={searchText}
              onChange={(e) => {
                setPage(1);
                setSearchText(e.target.value);
              }}
              placeholder="e.g. Ola or ola@example.no..."
              className="w-full h-10 px-3.5 rounded-xl bg-[#F7FAF8] border border-[#D4DFD8] focus:border-[#147A53] outline-none text-[14px]"
            />
          </div>

          <div>
            <label htmlFor="c-status" className="block text-[12px] font-semibold text-[#5B7065] mb-1">
              Status
            </label>
            <select
              id="c-status"
              value={status}
              onChange={(e) => {
                setPage(1);
                setStatus(e.target.value);
              }}
              className="w-full h-10 px-3 rounded-xl bg-[#F7FAF8] border border-[#D4DFD8] focus:border-[#147A53] outline-none text-[14px]"
            >
              <option value="">All statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="won">Won</option>
              <option value="lost">Lost</option>
            </select>
          </div>
        </div>
      </section>

      {error && (
        <div role="alert" className="p-4 rounded-2xl bg-[#FEF2F0] border border-[#F0C2B9] text-[#B8422C] text-[14px]">
          {error}
        </div>
      )}

      {statusNotice && (
        <div role="status" aria-live="polite" className="p-3.5 px-4 rounded-2xl bg-[#EAF4EF] border border-[#B6DCC8] text-[#14533C] text-[14px] font-medium flex items-center justify-between gap-3">
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice("")}
            className="text-[12px] font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Messages Table */}
      <div className="bg-[#FFFFFF] border border-[#E2E8E4] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(15,41,30,0.03),0_8px_24px_rgba(15,41,30,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px]">
            <thead>
              <tr className="bg-[#F7FAF8] border-b border-[#E6ECE8] text-[#5B7065] text-[12px] uppercase tracking-wider">
                <th className="py-3.5 px-5 font-semibold">Date</th>
                <th className="py-3.5 px-3 font-semibold">Sender</th>
                <th className="py-3.5 px-3 font-semibold">Topic &amp; Message</th>
                <th className="py-3.5 px-3 font-semibold">Status</th>
                <th className="py-3.5 px-5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(data?.leads ?? []).length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[#6E8278]">
                    {loading ? "Loading contact messages..." : "No contact messages found."}
                  </td>
                </tr>
              ) : (
                data?.leads.map((l) => {
                  const email = detailStr(l, "email") || l.location_text || "";
                  const subject = detailStr(l, "subject") || l.property_text || "General question";
                  const message = detailStr(l, "message");
                  const isDeleting = deletingId === l.id;
                  return (
                    <tr
                      key={l.id}
                      className={`border-b border-[#F1F5F2] last:border-0 hover:bg-[#F7FAF8] transition-colors ${
                        isDeleting ? "opacity-50" : ""
                      }`}
                    >
                      <td className="py-3.5 px-5 whitespace-nowrap text-[13px] tabular-nums text-[#63786D]">
                        {formatTs(l.created_at)}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="block font-semibold text-[#0F291E]">{l.name}</span>
                        {email && (
                          <a
                            href={`mailto:${email}`}
                            className="block text-[13px] text-[#147A53] hover:underline break-all"
                          >
                            {email}
                          </a>
                        )}
                        {l.phone && (
                          <a
                            href={`tel:${l.phone.replace(/\s+/g, "")}`}
                            className="block text-[12px] tabular-nums text-[#5B7065] hover:underline"
                          >
                            {l.phone}
                          </a>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-[13px] max-w-[380px]">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#EAF4EF] text-[#14533C] text-[11px] font-semibold mb-1">
                          {subject}
                        </span>
                        <span className="block text-[#273930] line-clamp-2">
                          {message || "—"}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <select
                          aria-label={`Status for ${l.name}`}
                          value={l.status}
                          onChange={(e) => void updateStatus(l.id, e.target.value as LeadStatus)}
                          className={`px-3 py-1 rounded-full text-[12px] font-semibold border cursor-pointer outline-none ${
                            STATUS_BADGE[l.status]
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="won">Won</option>
                          <option value="lost">Lost</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMsg(l);
                              setNotesDraft(l.notes || "");
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#F4F7F5] hover:bg-[#EAF4EF] border border-[#D8E2DC] text-[12px] font-semibold text-[#0F291E] cursor-pointer transition-colors"
                          >
                            Read
                          </button>
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => requestDelete(l)}
                            aria-label={`Delete message from ${l.name}`}
                            title="Delete this message"
                            className="p-1.5 px-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#FEF2F0] border border-[#E6DCD9] hover:border-[#F0C2B9] text-[#B8422C] text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-40"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">
                              {isDeleting ? "Deleting..." : "Delete"}
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-[#5B7065]">
            Page {page} of {totalPages} ({data?.total ?? 0} messages)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8E2DC] font-semibold disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8E2DC] font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Slide-over Message Inspector */}
      {activeMsg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 bg-[#0F291E]/40 backdrop-blur-[2px] flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveMsg(null);
          }}
        >
          <div className="w-full max-w-lg bg-[#FFFFFF] h-full p-6 sm:p-7 shadow-2xl overflow-y-auto space-y-6 border-l border-[#DCE5DF]">
            <div className="flex items-start justify-between gap-4 border-b border-[#EDF2EF] pb-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-display text-[25px] font-semibold text-[#0F291E]"
                >
                  {activeMsg.name}
                </h2>
                <p className="text-[14px] text-[#147A53] font-semibold mt-0.5">
                  {[
                    detailStr(activeMsg, "email") || activeMsg.location_text,
                    activeMsg.phone,
                    formatTs(activeMsg.created_at),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMsg(null)}
                className="px-3.5 py-1.5 rounded-full bg-[#F4F7F5] hover:bg-[#EAF4EF] border border-[#D8E2DC] text-[13px] font-semibold text-[#0F291E] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="space-y-2.5 rounded-2xl bg-[#F7FAF8] p-4 border border-[#E4ECE7]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#5B7065]">
                  Message
                </h3>
                {(detailStr(activeMsg, "subject") || activeMsg.property_text) && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EAF4EF] text-[#14533C] text-[12px] font-semibold">
                    {detailStr(activeMsg, "subject") || activeMsg.property_text}
                  </span>
                )}
              </div>
              <p className="text-[15px] leading-relaxed text-[#0F291E] whitespace-pre-wrap break-words">
                {detailStr(activeMsg, "message") || "—"}
              </p>
              {(detailStr(activeMsg, "email") || activeMsg.location_text) && (
                <div className="pt-2">
                  <a
                    href={`mailto:${detailStr(activeMsg, "email") || activeMsg.location_text}`}
                    className="inline-flex items-center px-4 py-2 rounded-full bg-[#147A53] hover:bg-[#0D5E3F] text-[#FFFFFF] text-[13px] font-semibold transition-colors"
                  >
                    Reply via email
                  </a>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-notes"
                className="block text-[13px] font-semibold uppercase tracking-wider text-[#5B7065]"
              >
                Internal Notes
              </label>
              <textarea
                id="contact-notes"
                rows={4}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Reply sent, follow-up details..."
                className="w-full p-3.5 rounded-xl bg-[#F7FAF8] border border-[#CFDAD3] focus:border-[#147A53] outline-none text-[14px]"
              />
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={deletingId === activeMsg.id}
                  onClick={() => requestDelete(activeMsg)}
                  className="h-10 px-4 rounded-full bg-[#FEF2F0] hover:bg-[#FDE4DF] border border-[#F0C2B9] text-[#B8422C] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>Delete message</span>
                </button>
                <button
                  type="button"
                  disabled={savingNote}
                  onClick={() => void saveNotes()}
                  className="h-10 px-5 rounded-full bg-[#147A53] hover:bg-[#0D5E3F] text-[#FFFFFF] text-[13px] font-semibold cursor-pointer transition-colors disabled:opacity-60"
                >
                  {savingNote ? "Saving..." : "Save notes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Native Modal Dialog for One-by-One Deletion */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-contact-title"
        onClose={handleDeleteDialogClose}
        className="m-auto w-[min(440px,calc(100vw-2rem))] rounded-2xl bg-[#FFFFFF] border border-[#DCE5DF] p-6 shadow-2xl backdrop:bg-[#0F291E]/45 backdrop:backdrop-blur-[2px]"
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <h1
              id="delete-contact-title"
              className="font-display text-[22px] font-semibold text-[#0F291E]"
            >
              Delete this message?
            </h1>
            <p className="text-[14px] text-[#5B7065] leading-relaxed">
              This permanently removes the contact submission from the database and cannot be undone.
            </p>
          </div>

          {pendingDelete && (
            <div className="rounded-xl bg-[#F7FAF8] border border-[#E4ECE7] p-3.5 text-[14px] space-y-0.5">
              <div className="font-semibold text-[#0F291E]">{pendingDelete.name}</div>
              <div className="text-[13px] text-[#5B7065]">
                {detailStr(pendingDelete, "email") || pendingDelete.location_text || pendingDelete.phone || "No contact info"}
              </div>
            </div>
          )}

          <form method="dialog" className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="submit"
              value="cancel"
              autoFocus
              className="h-10 px-4 rounded-full bg-[#F4F7F5] hover:bg-[#EAF4EF] border border-[#D8E2DC] text-[13px] font-semibold text-[#0F291E] cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              value="delete"
              className="h-10 px-5 rounded-full bg-[#B8422C] hover:bg-[#993320] text-[#FFFFFF] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <TrashIcon className="w-3.5 h-3.5" />
              <span>Delete message</span>
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default function AdminContactPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#147A53]">Loading contact messages...</div>}>
      <ContactMessagesInner />
    </Suspense>
  );
}
