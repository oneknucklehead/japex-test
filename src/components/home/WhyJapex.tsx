import { ShieldCheck, Wrench, Phone, Star } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "100-Point Inspection",
    desc: "Every car passes a rigorous mechanical and safety inspection before listing.",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Wrench,
    title: "Reconditioned & Ready",
    desc: "Serviced, detailed, and road-ready. What you see is exactly what you get.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Star,
    title: "No Hidden Fees",
    desc: "Drive-away pricing. The price you see is the price you pay — always.",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: Phone,
    title: "Dedicated Support",
    desc: "Our team is available every step of the way, from browsing to driving away.",
    color: "text-brand-600 bg-brand-50",
  },
];

export function WhyJapex() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Why choose JAPEX Motors?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We believe buying a used car should be straightforward, transparent, and stress-free.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`inline-flex p-3 rounded-xl mb-5 ${f.color}`}>
                <f.icon size={22} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
