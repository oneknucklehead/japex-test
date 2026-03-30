import Link from "next/link";
import { MessageSquare } from "lucide-react";

interface RecentEnquiriesProps {
  enquiries: {
    id: string;
    name: string;
    email: string;
    message: string;
    is_read: boolean;
    created_at: string;
    car?: { year: number; make: string; model: string } | null;
  }[];
}

export function RecentEnquiries({ enquiries }: RecentEnquiriesProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-900">Recent Enquiries</h2>
        <Link href="/admin/enquiries" className="text-xs text-brand-600 hover:underline font-medium">
          View all →
        </Link>
      </div>
      <div className="divide-y divide-gray-50">
        {enquiries.length === 0 ? (
          <div className="px-5 py-8 text-center text-gray-400 text-sm">
            No enquiries yet.
          </div>
        ) : (
          enquiries.map((enq) => (
            <div key={enq.id} className={`px-5 py-3 ${!enq.is_read ? "bg-brand-50/40" : ""}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <MessageSquare size={13} className="text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900">{enq.name}</p>
                    {enq.car && (
                      <p className="text-xs text-gray-400">
                        Re: {enq.car.year} {enq.car.make} {enq.car.model}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{enq.message}</p>
                  </div>
                </div>
                {!enq.is_read && (
                  <span className="w-2 h-2 bg-brand-600 rounded-full shrink-0 mt-2" />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
