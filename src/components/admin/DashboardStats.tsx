import { Car, Eye, MessageSquare, CheckCircle } from "lucide-react";
import type { DashboardStats } from "@/types";

export function DashboardStats({ stats }: { stats: DashboardStats }) {
  const cards = [
    { label: "Total Cars",        value: stats.total_cars,       icon: Car,           color: "bg-blue-50 text-blue-600" },
    { label: "Published",         value: stats.published_cars,   icon: Eye,           color: "bg-green-50 text-green-600" },
    { label: "Sold",              value: stats.sold_cars,        icon: CheckCircle,   color: "bg-purple-50 text-purple-600" },
    { label: "Unread Enquiries",  value: stats.unread_enquiries, icon: MessageSquare, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className={`inline-flex p-2.5 rounded-lg mb-4 ${card.color}`}>
            <card.icon size={18} />
          </div>
          <div className="text-2xl font-bold text-gray-900">{card.value}</div>
          <div className="text-sm text-gray-500 mt-0.5">{card.label}</div>
        </div>
      ))}
    </div>
  );
}
