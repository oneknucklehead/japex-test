import { CheckCircle2 } from "lucide-react";

export function CarFeaturesList({ features }: { features: string[] }) {
  if (!features || features.length === 0) return null;

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Features & Options</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-2.5 text-sm text-gray-700">
            <CheckCircle2 size={16} className="text-green-500 shrink-0" />
            {feature}
          </div>
        ))}
      </div>
    </div>
  );
}
