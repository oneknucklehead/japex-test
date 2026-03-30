import Link from "next/link";

const bodyTypes = [
  { label: "SUV",          emoji: "🚙", href: "/cars?body_type=SUV" },
  { label: "Sedan",        emoji: "🚗", href: "/cars?body_type=Sedan" },
  { label: "Hatchback",    emoji: "🚘", href: "/cars?body_type=Hatchback" },
  { label: "Ute",          emoji: "🛻", href: "/cars?body_type=Ute" },
  { label: "Wagon",        emoji: "🚐", href: "/cars?body_type=Wagon" },
  { label: "Coupe",        emoji: "🏎️", href: "/cars?body_type=Coupe" },
  { label: "Van",          emoji: "🚌", href: "/cars?body_type=Van" },
  { label: "People Mover", emoji: "🚌", href: "/cars?body_type=People+Mover" },
];

export function BodyTypeFilter() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
          Browse by type
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {bodyTypes.map((type) => (
            <Link
              key={type.label}
              href={type.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-brand-200 hover:bg-brand-50 transition-all duration-200 group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                {type.emoji}
              </span>
              <span className="text-xs font-medium text-gray-600 group-hover:text-brand-600 text-center leading-tight">
                {type.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
