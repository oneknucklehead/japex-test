"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ExternalLink, Mail } from "lucide-react";
import Link from "next/link";

interface EnquiriesTableProps {
  enquiries: {
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    is_read: boolean;
    created_at: string;
    car?: { id: string; year: number; make: string; model: string; variant: string; slug: string } | null;
  }[];
}

export function EnquiriesTable({ enquiries }: EnquiriesTableProps) {
  const router = useRouter();
  const [expanded, setExpanded] = useState<string | null>(null);

  async function markRead(id: string) {
    const supabase = createClient();
    await supabase.from("enquiries").update({ is_read: true }).eq("id", id);
    router.refresh();
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="px-4 py-3 w-4" />
              <th className="px-4 py-3">From</th>
              <th className="px-4 py-3">Car</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {enquiries.map((enq) => (
              <>
                <tr
                  key={enq.id}
                  className={`hover:bg-gray-50/50 cursor-pointer transition-colors ${!enq.is_read ? "bg-brand-50/30" : ""}`}
                  onClick={() => {
                    setExpanded(expanded === enq.id ? null : enq.id);
                    if (!enq.is_read) markRead(enq.id);
                  }}
                >
                  <td className="px-4 py-3">
                    {!enq.is_read && (
                      <div className="w-2 h-2 bg-brand-600 rounded-full" />
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{enq.name}</div>
                    <div className="text-xs text-gray-400">{enq.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    {enq.car ? (
                      <div>
                        <div className="font-medium text-gray-900 text-xs">
                          {enq.car.year} {enq.car.make} {enq.car.model}
                        </div>
                        <div className="text-xs text-gray-400">{enq.car.variant}</div>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs">General enquiry</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">
                    {new Date(enq.created_at).toLocaleDateString("en-AU", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={`mailto:${enq.email}`}
                        className="p-2 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                        title="Reply by email"
                      >
                        <Mail size={15} />
                      </a>
                      {enq.car?.slug && (
                        <Link
                          href={`/cars/${enq.car.slug}`}
                          target="_blank"
                          className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <ExternalLink size={15} />
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>

                {/* Expanded message row */}
                {expanded === enq.id && (
                  <tr key={`${enq.id}-expanded`}>
                    <td colSpan={5} className="px-8 py-4 bg-gray-50 border-b border-gray-100">
                      <div className="space-y-2">
                        {enq.phone && (
                          <p className="text-xs text-gray-500">
                            <span className="font-medium">Phone:</span> {enq.phone}
                          </p>
                        )}
                        <div className="bg-white rounded-lg border border-gray-100 p-4 text-sm text-gray-700 leading-relaxed">
                          {enq.message}
                        </div>
                        <a
                          href={`mailto:${enq.email}?subject=Re: Your enquiry about ${enq.car ? `${enq.car.year} ${enq.car.make} ${enq.car.model}` : "your enquiry"}`}
                          className="btn-primary text-xs inline-flex px-4 py-2"
                        >
                          <Mail size={13} /> Reply via Email
                        </a>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
